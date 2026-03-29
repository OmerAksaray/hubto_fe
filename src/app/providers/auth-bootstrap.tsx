import { useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import { queryClient } from "@/app/providers/query-client";
import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { setAuthenticated, setChecking, setUnauthenticated } from "@/app/store/slices/auth-slice";
import { authService } from "@/features/auth/api/auth-service";
import { setAuthFailureHandler } from "@/shared/api/base-api";
import { env } from "@/shared/config/env";

export function AuthBootstrap() {
  const dispatch = useAppDispatch();
  const authState = useAppSelector((state) => state.auth);
  const shouldBootstrapWithApi = !env.authBypassEnabled;

  useEffect(() => {
    if (shouldBootstrapWithApi) {
      dispatch(setChecking());
      return;
    }

    if (authState.isAuthenticated && authState.user) {
      if (authState.status !== "authenticated") {
        dispatch(setAuthenticated(authState.user));
      }
      return;
    }

    if (authState.status !== "unauthenticated") {
      dispatch(setUnauthenticated());
    }
  }, [authState.isAuthenticated, authState.status, authState.user, dispatch, shouldBootstrapWithApi]);

  const bootstrapQuery = useQuery({
    queryKey: ["auth", "bootstrap"],
    queryFn: authService.bootstrapSession,
    retry: false,
    staleTime: Number.POSITIVE_INFINITY,
    gcTime: Number.POSITIVE_INFINITY,
    enabled: shouldBootstrapWithApi,
  });

  useEffect(() => {
    if (!shouldBootstrapWithApi) {
      return;
    }

    if (bootstrapQuery.isSuccess) {
      dispatch(setAuthenticated(bootstrapQuery.data));
      return;
    }

    if (bootstrapQuery.isError) {
      dispatch(setUnauthenticated());
    }
  }, [bootstrapQuery.data, bootstrapQuery.isError, bootstrapQuery.isSuccess, dispatch, shouldBootstrapWithApi]);

  const authFailureCallback = useMemo(
    () => () => {
      dispatch(setUnauthenticated());
      queryClient.clear();
      if (window.location.pathname !== "/login") {
        window.location.assign("/login");
      }
    },
    [dispatch],
  );

  useEffect(() => {
    setAuthFailureHandler(authFailureCallback);
    return () => {
      setAuthFailureHandler(undefined);
    };
  }, [authFailureCallback]);

  return null;
}
