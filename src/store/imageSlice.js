import { createSlice } from '@reduxjs/toolkit';

const imageSlice = createSlice({
  name: 'image',
  initialState: {
    file: null,
    preview: null,
    result: null,
    loading: false,
    selectedObjects: [],
    params: {
      tone: 'Friendly',
      length: 'Medium',
      context: '',
      language: 'English'
    }
  },
  reducers: {
    setFile: (state, action) => {
      state.file = action.payload.file;
      state.preview = action.payload.preview;
      state.result = null;
      state.selectedObjects = [];
    },
    clearFile: (state) => {
      state.file = null;
      state.preview = null;
      state.result = null;
      state.selectedObjects = [];
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setResult: (state, action) => {
      state.result = action.payload;
    },
    toggleObjectSelection: (state, action) => {
      const index = action.payload;
      const idx = state.selectedObjects.indexOf(index);
      if (idx > -1) {
        state.selectedObjects.splice(idx, 1);
      } else {
        state.selectedObjects.push(index);
      }
    },
    setParams: (state, action) => {
      state.params = { ...state.params, ...action.payload };
    }
  }
});

export const {
  setFile,
  clearFile,
  setLoading,
  setResult,
  toggleObjectSelection,
  setParams
} = imageSlice.actions;

export default imageSlice.reducer;
