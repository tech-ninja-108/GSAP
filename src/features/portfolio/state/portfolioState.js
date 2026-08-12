export const initialPortfolioState = {
  isLoading: true,
  menuOpen: false,
};

export const portfolioActions = {
  startLoading: () => ({
    type: "START_LOADING",
  }),

  finishLoading: () => ({
    type: "FINISH_LOADING",
  }),

  openMenu: () => ({
    type: "OPEN_MENU",
  }),

  closeMenu: () => ({
    type: "CLOSE_MENU",
  }),

  toggleMenu: () => ({
    type: "TOGGLE_MENU",
  }),
};

export function portfolioReducer(state, action) {
  switch (action.type) {
    case "START_LOADING":
      return {
        ...state,
        isLoading: true,
      };

    case "FINISH_LOADING":
      return {
        ...state,
        isLoading: false,
        menuOpen: false,
      };

    case "OPEN_MENU":
      return {
        ...state,
        menuOpen: true,
      };

    case "CLOSE_MENU":
      return {
        ...state,
        menuOpen: false,
      };

    case "TOGGLE_MENU":
      return {
        ...state,
        menuOpen: !state.menuOpen,
      };

    default:
      return state;
  }
}
