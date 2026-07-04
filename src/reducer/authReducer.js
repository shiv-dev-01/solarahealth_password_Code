import { LOGIN_BEGIN, LOGIN_FAILURE, LOGIN_SUCCESS, LOGOUT } from "../Actions";

const authReducer = (state, action) => {
  switch (action.type) {
    case LOGIN_BEGIN:
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        error: null,
        loding: true,
      };
    case LOGIN_SUCCESS:
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload,
        userId: action.payload.user_id,
        error: null,
        loding: false,
      };
    case LOGIN_FAILURE:
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        error: action.payload,
        loding: false,
      };
    case LOGOUT:
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        error: null,
        loding: false,
      };
    default:
      return state;
  }
};

export default authReducer;
