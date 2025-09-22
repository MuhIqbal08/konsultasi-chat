import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  user: null,
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: "",
};

export const LoginUser = createAsyncThunk(
  "user/login",
  async (user, thunkAPI) => {
    try {
      const response = await axios.post("http://localhost:3500/login", {
        username: user.username,
        password: user.password,
      });
      return response.data;
    } catch (error) {
      if (error.response) {
        if (error.response.status === 404) {
          try {
            const responseDokter = await axios.post(
              "http://localhost:3500/login/dokter",
              {
                username: user.username,
                password: user.password,
              }
            );
            return responseDokter.data;
          } catch (dokterError) {
            if (dokterError.response) {
              if (dokterError.response.status === 404) {
                try {
                  const responseAdmin = await axios.post(
                    "http://localhost:3500/login/admin",
                    {
                      username: user.username,
                      password: user.password,
                    }
                  );
                  return responseAdmin.data;
                } catch (error) {
                  const message = error.response.data.message;
                  return thunkAPI.rejectWithValue(message);
                }
              } else {
                const message = dokterError.response.data.message;
                return thunkAPI.rejectWithValue(message);
              }
            }
          }
        } else {
          const message = error.response.data.message;
          return thunkAPI.rejectWithValue(message);
        }
      }
    }
  }
);

export const GetMe = createAsyncThunk("user/GetMe", async (_, thunkAPI) => {
  try {
    const response = await axios.get("http://localhost:3500/me");
    return response.data;
  } catch (error) {
    if (error.response) {
      const message = error.response.data.message;
      return thunkAPI.rejectWithValue(message);
    }
  }
});

export const GetMeDokter = createAsyncThunk(
  "dokter/GetMe",
  async (_, thunkAPI) => {
    try {
      const response = await axios.get("http://localhost:3500/me/dokter");
      return response.data;
    } catch (error) {
      if (error.response) {
        const message = error.response.data.message;
        return thunkAPI.rejectWithValue(message);
      }
    }
  }
);

export const GetMeAdmin = createAsyncThunk(
  "admin/GetMe",
  async (_, thunkAPI) => {
    try {
      const response = await axios.get("http://localhost:3500/me/admin");
      return response.data;
    } catch (error) {
      if (error.response) {
        const message = error.response.data.message;
        return thunkAPI.rejectWithValue(message);
      }
    }
  }
);

export const LogOut = createAsyncThunk("user/LogOut", async () => {
  await axios.delete("http://localhost:3500/logout");
});

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    reset: (state) => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(LoginUser.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(LoginUser.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.user = action.payload;
    });
    builder.addCase(LoginUser.rejected, (state, action) => {
      state.isLoading = false;
      state.isError = true;
      state.message = action.payload;
    });

    // Get User Login
    builder.addCase(GetMe.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(GetMe.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.user = action.payload;
    });
    builder.addCase(GetMe.rejected, (state, action) => {
      state.isLoading = false;
      state.isError = true;
      state.message = action.payload;
    });

    // Get Dokter Login
    builder.addCase(GetMeDokter.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(GetMeDokter.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.user = action.payload;
    });
    builder.addCase(GetMeDokter.rejected, (state, action) => {
      state.isLoading = false;
      state.isError = true;
      state.message = action.payload;
    });

    // Get Dokter Admin
    builder.addCase(GetMeAdmin.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(GetMeAdmin.fulfilled, (state, action) => {
      state.isLoading = false;
      state.isSuccess = true;
      state.user = action.payload;
    });
    builder.addCase(GetMeAdmin.rejected, (state, action) => {
      state.isLoading = false;
      state.isError = true;
      state.message = action.payload;
    });
  },
});

export const { reset } = authSlice.actions;
export default authSlice.reducer;
