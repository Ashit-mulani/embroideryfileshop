"use client";

import { AppDispatch, RootState, store } from "@/lib/store/store";
import { ReactNode, useEffect } from "react";
import {
  Provider,
  TypedUseSelectorHook,
  useDispatch,
  useSelector,
} from "react-redux";

export default function ReduxProvider({
  children,
  data,
}: {
  children: ReactNode;
  data?: any;
}) {
  return (
    <Provider store={store}>
      {/* <InitRedux data={data} /> */}
      {children}
    </Provider>
  );
}

export const useAppDispatch = () => useDispatch<AppDispatch>();

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

function InitRedux({ data }: { data: any }) {
  const dispatch = useAppDispatch();

  useEffect(() => {}, [data]);

  return null;
}
