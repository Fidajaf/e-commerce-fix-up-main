import React, { createContext, useContext, useReducer, useEffect } from "react";
import { Product } from "@/data/products";

interface WishlistState {
  items: Product[];
}

type WishlistAction =
  | { type: "ADD_ITEM"; payload: Product }
  | { type: "REMOVE_ITEM"; payload: number }
  | { type: "TOGGLE_ITEM"; payload: Product }
  | { type: "CLEAR_WISHLIST" };

const initialState: WishlistState = {
  items: [],
};

function wishlistReducer(state: WishlistState, action: WishlistAction): WishlistState {
  switch (action.type) {
    case "ADD_ITEM": {
      if (state.items.find((item) => item.id === action.payload.id)) {
        return state;
      }
      return { ...state, items: [...state.items, action.payload] };
    }

    case "REMOVE_ITEM": {
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    }

    case "TOGGLE_ITEM": {
      const exists = state.items.find((item) => item.id === action.payload.id);
      if (exists) {
        return {
          ...state,
          items: state.items.filter((item) => item.id !== action.payload.id),
        };
      }
      return { ...state, items: [...state.items, action.payload] };
    }

    case "CLEAR_WISHLIST":
      return { ...state, items: [] };

    default:
      return state;
  }
}

interface WishlistContextType {
  state: WishlistState;
  addItem: (product: Product) => void;
  removeItem: (productId: number) => void;
  toggleItem: (product: Product) => void;
  clearWishlist: () => void;
  isInWishlist: (productId: number) => boolean;
  totalItems: number;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(wishlistReducer, initialState, () => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("wishlist");
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          return { items: parsed.items || [] };
        } catch {
          return initialState;
        }
      }
    }
    return initialState;
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify({ items: state.items }));
  }, [state.items]);

  const addItem = (product: Product) => dispatch({ type: "ADD_ITEM", payload: product });
  const removeItem = (productId: number) => dispatch({ type: "REMOVE_ITEM", payload: productId });
  const toggleItem = (product: Product) => dispatch({ type: "TOGGLE_ITEM", payload: product });
  const clearWishlist = () => dispatch({ type: "CLEAR_WISHLIST" });
  const isInWishlist = (productId: number) => state.items.some((item) => item.id === productId);
  const totalItems = state.items.length;

  return (
    <WishlistContext.Provider
      value={{
        state,
        addItem,
        removeItem,
        toggleItem,
        clearWishlist,
        isInWishlist,
        totalItems,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}
