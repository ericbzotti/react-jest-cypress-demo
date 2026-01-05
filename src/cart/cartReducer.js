export function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const exists = state.items.some(p => p.id === action.product.id);
      if (exists) return state;
      return { ...state, items: [...state.items, action.product] };
    }
    case "REMOVE":
      return { ...state, items: state.items.filter(p => p.id !== action.id) };
    case "CLEAR":
      return { ...state, items: [] };
    default:
      return state;
  }
}
