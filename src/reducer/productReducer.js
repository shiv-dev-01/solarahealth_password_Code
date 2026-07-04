import {
  PRODUCT_DATA_BEGIN,
  PRODUCT_DATA_FAILURE,
  PRODUCT_DATA_SUCCESS,
  PRODUCT_STATUS_DATA_BEGIN,
  PRODUCT_STATUS_DATA_FAILURE,
  PRODUCT_STATUS_DATA_SUCCESS,
  USER_FORM_DATA_BEGIN,
  USER_FORM_DATA_FAILURE,
  USER_FORM_DATA_SUCCESS,
  CART_PRODUCT_DATA_BEGIN,
  CART_PRODUCT_DATA_FAILURE,
  CART_PRODUCT_DATA_SUCCESS,
  SINGLE_PRODUCT_DETAIL_BEGIN,
  SINGLE_PRODUCT_DETAIL_FAILURE,
  SINGLE_PRODUCT_DETAIL_SUCCESS,
  FULLBODY_STATUS_DATA_BEGIN,
  FULLBODY_STATUS_DATA_FAILURE,
  FULLBODY_STATUS_DATA_SUCCESS,
} from "../Actions";

const productReducer = (state, action) => {
  switch (action.type) {
    case PRODUCT_DATA_BEGIN:
      return {
        ...state,
        Productloding: true,
      };
    case PRODUCT_DATA_SUCCESS:
      return {
        ...state,
        allproducts: action.payload.product,
        intakeStatus: action.payload.status,
        error: null,
        Productloding: false,
      };
    case PRODUCT_DATA_FAILURE:
      return {
        ...state,
        allproducts: null,
        intakeStatus: "",
        error: action.payload,
        Productloding: false,
      };

    case CART_PRODUCT_DATA_BEGIN:
      return {
        ...state,
        listProductloding: true,
      };
    case CART_PRODUCT_DATA_SUCCESS:
      return {
        ...state,
        cartProductDetail: action.payload,
        error: null,
        listProductloding: false,
      };
    case CART_PRODUCT_DATA_FAILURE:
      return {
        ...state,
        cartProductDetail: null,
        error: action.payload,
        listProductloding: false,
      };

    case PRODUCT_STATUS_DATA_BEGIN:
      return {
        ...state,
        loding: true,
      };
    case PRODUCT_STATUS_DATA_SUCCESS:
      return {
        ...state,
        userstatus: action.payload,
        error: null,
        loding: false,
      };
    case PRODUCT_STATUS_DATA_FAILURE:
      return {
        ...state,
        userstatus: "",
        error: action.payload,
        loding: false,
      };

    // full body status

    case FULLBODY_STATUS_DATA_BEGIN:
      return {
        ...state,
        loding: true,
      };
    case FULLBODY_STATUS_DATA_SUCCESS:
      return {
        ...state,
        fullbodyuploadstatus: action.payload,
        error: null,
        loding: false,
      };
    case FULLBODY_STATUS_DATA_FAILURE:
      return {
        ...state,
        fullbodystatus: "",
        error: action.payload,
        loding: false,
      };

    case SINGLE_PRODUCT_DETAIL_BEGIN:
      return {
        ...state,
        loding: true,
      };
    case SINGLE_PRODUCT_DETAIL_SUCCESS:
      return {
        ...state,
        singleProductDetail: action.payload,
        error: null,
        loding: false,
      };
    case SINGLE_PRODUCT_DETAIL_FAILURE:
      return {
        ...state,
        singleProductDetail: [],
        error: action.payload,
        loding: false,
      };

    case USER_FORM_DATA_BEGIN:
      return {
        ...state,
        loding: true,
      };
    case USER_FORM_DATA_SUCCESS:
      return {
        ...state,
        userData: action.payload,
        error: null,
        loding: false,
      };
    case USER_FORM_DATA_FAILURE:
      return {
        ...state,
        userData: null,
        error: action.payload,
        loding: false,
      };

    default:
      return state;
  }
};

export default productReducer;
