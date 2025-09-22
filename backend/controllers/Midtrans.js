import midtransClient from 'midtrans-client';

let snap = new midtransClient.Snap({
    isProduction: false,
    serverKey: process.env.MIDTRANS_SERVER_KEY,
    clientKey: process.env.MIDTRANS_CLIENT_KEY
});

export const postMidtrans = async (req, res) => {
    const { uuid, doctorName, harga } = req.body;
    let parameters = {
        item_details: [{
            id: uuid,
            price: harga,
            quantity: 1,
            name: doctorName
        }],
        transaction_details: {
            order_id: uuid + new Date().getTime(),
            gross_amount: harga
        },
    };

    try {
        console.log('Parameters:', parameters);
        const transaction = await snap.createTransactionToken(parameters);
        // return transaction
        // console.log('transactionToken:', transaction);
        res.status(200).json({ token: transaction });
    } catch (error) {
        console.error('Error creating transaction:', error.message);
        res.status(500).json({ message: 'Error creating transaction', error: error.message });
    }
};

