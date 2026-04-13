var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _client, _currentQuery, _currentQueryInitialState, _currentResult, _currentResultState, _currentResultOptions, _currentThenable, _selectError, _selectFn, _selectResult, _lastQueryWithDefinedData, _staleTimeoutId, _refetchIntervalId, _currentRefetchInterval, _trackedProps, _QueryObserver_instances, executeFetch_fn, updateStaleTimeout_fn, computeRefetchInterval_fn, updateRefetchInterval_fn, updateTimers_fn, clearStaleTimeout_fn, clearRefetchInterval_fn, updateQuery_fn, notify_fn, _a;
import { S as Subscribable, p as pendingThenable, b as resolveEnabled, s as shallowEqualObjects, d as resolveStaleTime, n as noop, e as environmentManager, i as isValidTimeout, t as timeUntilStale, f as timeoutManager, g as focusManager, h as fetchState, k as replaceData, l as notifyManager, r as reactExports, m as shouldThrowError, o as useQueryClient, c as createLucideIcon, j as jsxRuntimeExports, R as React } from "./index-BL_LL0tV.js";
import { a as clsx, c as cn } from "./utils-2v2HxlWs.js";
var QueryObserver = (_a = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _QueryObserver_instances);
    __privateAdd(this, _client);
    __privateAdd(this, _currentQuery);
    __privateAdd(this, _currentQueryInitialState);
    __privateAdd(this, _currentResult);
    __privateAdd(this, _currentResultState);
    __privateAdd(this, _currentResultOptions);
    __privateAdd(this, _currentThenable);
    __privateAdd(this, _selectError);
    __privateAdd(this, _selectFn);
    __privateAdd(this, _selectResult);
    // This property keeps track of the last query with defined data.
    // It will be used to pass the previous data and query to the placeholder function between renders.
    __privateAdd(this, _lastQueryWithDefinedData);
    __privateAdd(this, _staleTimeoutId);
    __privateAdd(this, _refetchIntervalId);
    __privateAdd(this, _currentRefetchInterval);
    __privateAdd(this, _trackedProps, /* @__PURE__ */ new Set());
    this.options = options;
    __privateSet(this, _client, client);
    __privateSet(this, _selectError, null);
    __privateSet(this, _currentThenable, pendingThenable());
    this.bindMethods();
    this.setOptions(options);
  }
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    if (this.listeners.size === 1) {
      __privateGet(this, _currentQuery).addObserver(this);
      if (shouldFetchOnMount(__privateGet(this, _currentQuery), this.options)) {
        __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
      } else {
        this.updateResult();
      }
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) {
      this.destroy();
    }
  }
  shouldFetchOnReconnect() {
    return shouldFetchOn(
      __privateGet(this, _currentQuery),
      this.options,
      this.options.refetchOnReconnect
    );
  }
  shouldFetchOnWindowFocus() {
    return shouldFetchOn(
      __privateGet(this, _currentQuery),
      this.options,
      this.options.refetchOnWindowFocus
    );
  }
  destroy() {
    this.listeners = /* @__PURE__ */ new Set();
    __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
    __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
    __privateGet(this, _currentQuery).removeObserver(this);
  }
  setOptions(options) {
    const prevOptions = this.options;
    const prevQuery = __privateGet(this, _currentQuery);
    this.options = __privateGet(this, _client).defaultQueryOptions(options);
    if (this.options.enabled !== void 0 && typeof this.options.enabled !== "boolean" && typeof this.options.enabled !== "function" && typeof resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== "boolean") {
      throw new Error(
        "Expected enabled to be a boolean or a callback that returns a boolean"
      );
    }
    __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
    __privateGet(this, _currentQuery).setOptions(this.options);
    if (prevOptions._defaulted && !shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client).getQueryCache().notify({
        type: "observerOptionsUpdated",
        query: __privateGet(this, _currentQuery),
        observer: this
      });
    }
    const mounted = this.hasListeners();
    if (mounted && shouldFetchOptionally(
      __privateGet(this, _currentQuery),
      prevQuery,
      this.options,
      prevOptions
    )) {
      __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    }
    this.updateResult();
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveEnabled(prevOptions.enabled, __privateGet(this, _currentQuery)) || resolveStaleTime(this.options.staleTime, __privateGet(this, _currentQuery)) !== resolveStaleTime(prevOptions.staleTime, __privateGet(this, _currentQuery)))) {
      __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
    }
    const nextRefetchInterval = __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this);
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveEnabled(prevOptions.enabled, __privateGet(this, _currentQuery)) || nextRefetchInterval !== __privateGet(this, _currentRefetchInterval))) {
      __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, nextRefetchInterval);
    }
  }
  getOptimisticResult(options) {
    const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), options);
    const result = this.createResult(query, options);
    if (shouldAssignObserverCurrentProperties(this, result)) {
      __privateSet(this, _currentResult, result);
      __privateSet(this, _currentResultOptions, this.options);
      __privateSet(this, _currentResultState, __privateGet(this, _currentQuery).state);
    }
    return result;
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult);
  }
  trackResult(result, onPropTracked) {
    return new Proxy(result, {
      get: (target, key) => {
        this.trackProp(key);
        onPropTracked == null ? void 0 : onPropTracked(key);
        if (key === "promise") {
          this.trackProp("data");
          if (!this.options.experimental_prefetchInRender && __privateGet(this, _currentThenable).status === "pending") {
            __privateGet(this, _currentThenable).reject(
              new Error(
                "experimental_prefetchInRender feature flag is not enabled"
              )
            );
          }
        }
        return Reflect.get(target, key);
      }
    });
  }
  trackProp(key) {
    __privateGet(this, _trackedProps).add(key);
  }
  getCurrentQuery() {
    return __privateGet(this, _currentQuery);
  }
  refetch({ ...options } = {}) {
    return this.fetch({
      ...options
    });
  }
  fetchOptimistic(options) {
    const defaultedOptions = __privateGet(this, _client).defaultQueryOptions(options);
    const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), defaultedOptions);
    return query.fetch().then(() => this.createResult(query, defaultedOptions));
  }
  fetch(fetchOptions) {
    return __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this, {
      ...fetchOptions,
      cancelRefetch: fetchOptions.cancelRefetch ?? true
    }).then(() => {
      this.updateResult();
      return __privateGet(this, _currentResult);
    });
  }
  createResult(query, options) {
    var _a2;
    const prevQuery = __privateGet(this, _currentQuery);
    const prevOptions = this.options;
    const prevResult = __privateGet(this, _currentResult);
    const prevResultState = __privateGet(this, _currentResultState);
    const prevResultOptions = __privateGet(this, _currentResultOptions);
    const queryChange = query !== prevQuery;
    const queryInitialState = queryChange ? query.state : __privateGet(this, _currentQueryInitialState);
    const { state } = query;
    let newState = { ...state };
    let isPlaceholderData = false;
    let data;
    if (options._optimisticResults) {
      const mounted = this.hasListeners();
      const fetchOnMount = !mounted && shouldFetchOnMount(query, options);
      const fetchOptionally = mounted && shouldFetchOptionally(query, prevQuery, options, prevOptions);
      if (fetchOnMount || fetchOptionally) {
        newState = {
          ...newState,
          ...fetchState(state.data, query.options)
        };
      }
      if (options._optimisticResults === "isRestoring") {
        newState.fetchStatus = "idle";
      }
    }
    let { error, errorUpdatedAt, status } = newState;
    data = newState.data;
    let skipSelect = false;
    if (options.placeholderData !== void 0 && data === void 0 && status === "pending") {
      let placeholderData;
      if ((prevResult == null ? void 0 : prevResult.isPlaceholderData) && options.placeholderData === (prevResultOptions == null ? void 0 : prevResultOptions.placeholderData)) {
        placeholderData = prevResult.data;
        skipSelect = true;
      } else {
        placeholderData = typeof options.placeholderData === "function" ? options.placeholderData(
          (_a2 = __privateGet(this, _lastQueryWithDefinedData)) == null ? void 0 : _a2.state.data,
          __privateGet(this, _lastQueryWithDefinedData)
        ) : options.placeholderData;
      }
      if (placeholderData !== void 0) {
        status = "success";
        data = replaceData(
          prevResult == null ? void 0 : prevResult.data,
          placeholderData,
          options
        );
        isPlaceholderData = true;
      }
    }
    if (options.select && data !== void 0 && !skipSelect) {
      if (prevResult && data === (prevResultState == null ? void 0 : prevResultState.data) && options.select === __privateGet(this, _selectFn)) {
        data = __privateGet(this, _selectResult);
      } else {
        try {
          __privateSet(this, _selectFn, options.select);
          data = options.select(data);
          data = replaceData(prevResult == null ? void 0 : prevResult.data, data, options);
          __privateSet(this, _selectResult, data);
          __privateSet(this, _selectError, null);
        } catch (selectError) {
          __privateSet(this, _selectError, selectError);
        }
      }
    }
    if (__privateGet(this, _selectError)) {
      error = __privateGet(this, _selectError);
      data = __privateGet(this, _selectResult);
      errorUpdatedAt = Date.now();
      status = "error";
    }
    const isFetching = newState.fetchStatus === "fetching";
    const isPending = status === "pending";
    const isError = status === "error";
    const isLoading = isPending && isFetching;
    const hasData = data !== void 0;
    const result = {
      status,
      fetchStatus: newState.fetchStatus,
      isPending,
      isSuccess: status === "success",
      isError,
      isInitialLoading: isLoading,
      isLoading,
      data,
      dataUpdatedAt: newState.dataUpdatedAt,
      error,
      errorUpdatedAt,
      failureCount: newState.fetchFailureCount,
      failureReason: newState.fetchFailureReason,
      errorUpdateCount: newState.errorUpdateCount,
      isFetched: query.isFetched(),
      isFetchedAfterMount: newState.dataUpdateCount > queryInitialState.dataUpdateCount || newState.errorUpdateCount > queryInitialState.errorUpdateCount,
      isFetching,
      isRefetching: isFetching && !isPending,
      isLoadingError: isError && !hasData,
      isPaused: newState.fetchStatus === "paused",
      isPlaceholderData,
      isRefetchError: isError && hasData,
      isStale: isStale(query, options),
      refetch: this.refetch,
      promise: __privateGet(this, _currentThenable),
      isEnabled: resolveEnabled(options.enabled, query) !== false
    };
    const nextResult = result;
    if (this.options.experimental_prefetchInRender) {
      const hasResultData = nextResult.data !== void 0;
      const isErrorWithoutData = nextResult.status === "error" && !hasResultData;
      const finalizeThenableIfPossible = (thenable) => {
        if (isErrorWithoutData) {
          thenable.reject(nextResult.error);
        } else if (hasResultData) {
          thenable.resolve(nextResult.data);
        }
      };
      const recreateThenable = () => {
        const pending = __privateSet(this, _currentThenable, nextResult.promise = pendingThenable());
        finalizeThenableIfPossible(pending);
      };
      const prevThenable = __privateGet(this, _currentThenable);
      switch (prevThenable.status) {
        case "pending":
          if (query.queryHash === prevQuery.queryHash) {
            finalizeThenableIfPossible(prevThenable);
          }
          break;
        case "fulfilled":
          if (isErrorWithoutData || nextResult.data !== prevThenable.value) {
            recreateThenable();
          }
          break;
        case "rejected":
          if (!isErrorWithoutData || nextResult.error !== prevThenable.reason) {
            recreateThenable();
          }
          break;
      }
    }
    return nextResult;
  }
  updateResult() {
    const prevResult = __privateGet(this, _currentResult);
    const nextResult = this.createResult(__privateGet(this, _currentQuery), this.options);
    __privateSet(this, _currentResultState, __privateGet(this, _currentQuery).state);
    __privateSet(this, _currentResultOptions, this.options);
    if (__privateGet(this, _currentResultState).data !== void 0) {
      __privateSet(this, _lastQueryWithDefinedData, __privateGet(this, _currentQuery));
    }
    if (shallowEqualObjects(nextResult, prevResult)) {
      return;
    }
    __privateSet(this, _currentResult, nextResult);
    const shouldNotifyListeners = () => {
      if (!prevResult) {
        return true;
      }
      const { notifyOnChangeProps } = this.options;
      const notifyOnChangePropsValue = typeof notifyOnChangeProps === "function" ? notifyOnChangeProps() : notifyOnChangeProps;
      if (notifyOnChangePropsValue === "all" || !notifyOnChangePropsValue && !__privateGet(this, _trackedProps).size) {
        return true;
      }
      const includedProps = new Set(
        notifyOnChangePropsValue ?? __privateGet(this, _trackedProps)
      );
      if (this.options.throwOnError) {
        includedProps.add("error");
      }
      return Object.keys(__privateGet(this, _currentResult)).some((key) => {
        const typedKey = key;
        const changed = __privateGet(this, _currentResult)[typedKey] !== prevResult[typedKey];
        return changed && includedProps.has(typedKey);
      });
    };
    __privateMethod(this, _QueryObserver_instances, notify_fn).call(this, { listeners: shouldNotifyListeners() });
  }
  onQueryUpdate() {
    this.updateResult();
    if (this.hasListeners()) {
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
}, _client = new WeakMap(), _currentQuery = new WeakMap(), _currentQueryInitialState = new WeakMap(), _currentResult = new WeakMap(), _currentResultState = new WeakMap(), _currentResultOptions = new WeakMap(), _currentThenable = new WeakMap(), _selectError = new WeakMap(), _selectFn = new WeakMap(), _selectResult = new WeakMap(), _lastQueryWithDefinedData = new WeakMap(), _staleTimeoutId = new WeakMap(), _refetchIntervalId = new WeakMap(), _currentRefetchInterval = new WeakMap(), _trackedProps = new WeakMap(), _QueryObserver_instances = new WeakSet(), executeFetch_fn = function(fetchOptions) {
  __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
  let promise = __privateGet(this, _currentQuery).fetch(
    this.options,
    fetchOptions
  );
  if (!(fetchOptions == null ? void 0 : fetchOptions.throwOnError)) {
    promise = promise.catch(noop);
  }
  return promise;
}, updateStaleTimeout_fn = function() {
  __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
  const staleTime = resolveStaleTime(
    this.options.staleTime,
    __privateGet(this, _currentQuery)
  );
  if (environmentManager.isServer() || __privateGet(this, _currentResult).isStale || !isValidTimeout(staleTime)) {
    return;
  }
  const time = timeUntilStale(__privateGet(this, _currentResult).dataUpdatedAt, staleTime);
  const timeout = time + 1;
  __privateSet(this, _staleTimeoutId, timeoutManager.setTimeout(() => {
    if (!__privateGet(this, _currentResult).isStale) {
      this.updateResult();
    }
  }, timeout));
}, computeRefetchInterval_fn = function() {
  return (typeof this.options.refetchInterval === "function" ? this.options.refetchInterval(__privateGet(this, _currentQuery)) : this.options.refetchInterval) ?? false;
}, updateRefetchInterval_fn = function(nextInterval) {
  __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
  __privateSet(this, _currentRefetchInterval, nextInterval);
  if (environmentManager.isServer() || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) === false || !isValidTimeout(__privateGet(this, _currentRefetchInterval)) || __privateGet(this, _currentRefetchInterval) === 0) {
    return;
  }
  __privateSet(this, _refetchIntervalId, timeoutManager.setInterval(() => {
    if (this.options.refetchIntervalInBackground || focusManager.isFocused()) {
      __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    }
  }, __privateGet(this, _currentRefetchInterval)));
}, updateTimers_fn = function() {
  __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
  __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this));
}, clearStaleTimeout_fn = function() {
  if (__privateGet(this, _staleTimeoutId)) {
    timeoutManager.clearTimeout(__privateGet(this, _staleTimeoutId));
    __privateSet(this, _staleTimeoutId, void 0);
  }
}, clearRefetchInterval_fn = function() {
  if (__privateGet(this, _refetchIntervalId)) {
    timeoutManager.clearInterval(__privateGet(this, _refetchIntervalId));
    __privateSet(this, _refetchIntervalId, void 0);
  }
}, updateQuery_fn = function() {
  const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), this.options);
  if (query === __privateGet(this, _currentQuery)) {
    return;
  }
  const prevQuery = __privateGet(this, _currentQuery);
  __privateSet(this, _currentQuery, query);
  __privateSet(this, _currentQueryInitialState, query.state);
  if (this.hasListeners()) {
    prevQuery == null ? void 0 : prevQuery.removeObserver(this);
    query.addObserver(this);
  }
}, notify_fn = function(notifyOptions) {
  notifyManager.batch(() => {
    if (notifyOptions.listeners) {
      this.listeners.forEach((listener) => {
        listener(__privateGet(this, _currentResult));
      });
    }
    __privateGet(this, _client).getQueryCache().notify({
      query: __privateGet(this, _currentQuery),
      type: "observerResultsUpdated"
    });
  });
}, _a);
function shouldLoadOnMount(query, options) {
  return resolveEnabled(options.enabled, query) !== false && query.state.data === void 0 && !(query.state.status === "error" && options.retryOnMount === false);
}
function shouldFetchOnMount(query, options) {
  return shouldLoadOnMount(query, options) || query.state.data !== void 0 && shouldFetchOn(query, options, options.refetchOnMount);
}
function shouldFetchOn(query, options, field) {
  if (resolveEnabled(options.enabled, query) !== false && resolveStaleTime(options.staleTime, query) !== "static") {
    const value = typeof field === "function" ? field(query) : field;
    return value === "always" || value !== false && isStale(query, options);
  }
  return false;
}
function shouldFetchOptionally(query, prevQuery, options, prevOptions) {
  return (query !== prevQuery || resolveEnabled(prevOptions.enabled, query) === false) && (!options.suspense || query.state.status !== "error") && isStale(query, options);
}
function isStale(query, options) {
  return resolveEnabled(options.enabled, query) !== false && query.isStaleByTime(resolveStaleTime(options.staleTime, query));
}
function shouldAssignObserverCurrentProperties(observer, optimisticResult) {
  if (!shallowEqualObjects(observer.getCurrentResult(), optimisticResult)) {
    return true;
  }
  return false;
}
var IsRestoringContext = reactExports.createContext(false);
var useIsRestoring = () => reactExports.useContext(IsRestoringContext);
IsRestoringContext.Provider;
function createValue() {
  let isReset = false;
  return {
    clearReset: () => {
      isReset = false;
    },
    reset: () => {
      isReset = true;
    },
    isReset: () => {
      return isReset;
    }
  };
}
var QueryErrorResetBoundaryContext = reactExports.createContext(createValue());
var useQueryErrorResetBoundary = () => reactExports.useContext(QueryErrorResetBoundaryContext);
var ensurePreventErrorBoundaryRetry = (options, errorResetBoundary, query) => {
  const throwOnError = (query == null ? void 0 : query.state.error) && typeof options.throwOnError === "function" ? shouldThrowError(options.throwOnError, [query.state.error, query]) : options.throwOnError;
  if (options.suspense || options.experimental_prefetchInRender || throwOnError) {
    if (!errorResetBoundary.isReset()) {
      options.retryOnMount = false;
    }
  }
};
var useClearResetErrorBoundary = (errorResetBoundary) => {
  reactExports.useEffect(() => {
    errorResetBoundary.clearReset();
  }, [errorResetBoundary]);
};
var getHasError = ({
  result,
  errorResetBoundary,
  throwOnError,
  query,
  suspense
}) => {
  return result.isError && !errorResetBoundary.isReset() && !result.isFetching && query && (suspense && result.data === void 0 || shouldThrowError(throwOnError, [result.error, query]));
};
var ensureSuspenseTimers = (defaultedOptions) => {
  if (defaultedOptions.suspense) {
    const MIN_SUSPENSE_TIME_MS = 1e3;
    const clamp = (value) => value === "static" ? value : Math.max(value ?? MIN_SUSPENSE_TIME_MS, MIN_SUSPENSE_TIME_MS);
    const originalStaleTime = defaultedOptions.staleTime;
    defaultedOptions.staleTime = typeof originalStaleTime === "function" ? (...args) => clamp(originalStaleTime(...args)) : clamp(originalStaleTime);
    if (typeof defaultedOptions.gcTime === "number") {
      defaultedOptions.gcTime = Math.max(
        defaultedOptions.gcTime,
        MIN_SUSPENSE_TIME_MS
      );
    }
  }
};
var willFetch = (result, isRestoring) => result.isLoading && result.isFetching && !isRestoring;
var shouldSuspend = (defaultedOptions, result) => (defaultedOptions == null ? void 0 : defaultedOptions.suspense) && result.isPending;
var fetchOptimistic = (defaultedOptions, observer, errorResetBoundary) => observer.fetchOptimistic(defaultedOptions).catch(() => {
  errorResetBoundary.clearReset();
});
function useBaseQuery(options, Observer, queryClient) {
  var _a2, _b, _c, _d;
  const isRestoring = useIsRestoring();
  const errorResetBoundary = useQueryErrorResetBoundary();
  const client = useQueryClient();
  const defaultedOptions = client.defaultQueryOptions(options);
  (_b = (_a2 = client.getDefaultOptions().queries) == null ? void 0 : _a2._experimental_beforeQuery) == null ? void 0 : _b.call(
    _a2,
    defaultedOptions
  );
  const query = client.getQueryCache().get(defaultedOptions.queryHash);
  defaultedOptions._optimisticResults = isRestoring ? "isRestoring" : "optimistic";
  ensureSuspenseTimers(defaultedOptions);
  ensurePreventErrorBoundaryRetry(defaultedOptions, errorResetBoundary, query);
  useClearResetErrorBoundary(errorResetBoundary);
  const isNewCacheEntry = !client.getQueryCache().get(defaultedOptions.queryHash);
  const [observer] = reactExports.useState(
    () => new Observer(
      client,
      defaultedOptions
    )
  );
  const result = observer.getOptimisticResult(defaultedOptions);
  const shouldSubscribe = !isRestoring && options.subscribed !== false;
  reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => {
        const unsubscribe = shouldSubscribe ? observer.subscribe(notifyManager.batchCalls(onStoreChange)) : noop;
        observer.updateResult();
        return unsubscribe;
      },
      [observer, shouldSubscribe]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  reactExports.useEffect(() => {
    observer.setOptions(defaultedOptions);
  }, [defaultedOptions, observer]);
  if (shouldSuspend(defaultedOptions, result)) {
    throw fetchOptimistic(defaultedOptions, observer, errorResetBoundary);
  }
  if (getHasError({
    result,
    errorResetBoundary,
    throwOnError: defaultedOptions.throwOnError,
    query,
    suspense: defaultedOptions.suspense
  })) {
    throw result.error;
  }
  (_d = (_c = client.getDefaultOptions().queries) == null ? void 0 : _c._experimental_afterQuery) == null ? void 0 : _d.call(
    _c,
    defaultedOptions,
    result
  );
  if (defaultedOptions.experimental_prefetchInRender && !environmentManager.isServer() && willFetch(result, isRestoring)) {
    const promise = isNewCacheEntry ? (
      // Fetch immediately on render in order to ensure `.promise` is resolved even if the component is unmounted
      fetchOptimistic(defaultedOptions, observer, errorResetBoundary)
    ) : (
      // subscribe to the "cache promise" so that we can finalize the currentThenable once data comes in
      query == null ? void 0 : query.promise
    );
    promise == null ? void 0 : promise.catch(noop).finally(() => {
      observer.updateResult();
    });
  }
  return !defaultedOptions.notifyOnChangeProps ? observer.trackResult(result) : result;
}
function useQuery(options, queryClient) {
  return useBaseQuery(options, QueryObserver);
}
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode);
function setRef(ref, value) {
  if (typeof ref === "function") {
    return ref(value);
  } else if (ref !== null && ref !== void 0) {
    ref.current = value;
  }
}
function composeRefs(...refs) {
  return (node) => {
    let hasCleanup = false;
    const cleanups = refs.map((ref) => {
      const cleanup = setRef(ref, node);
      if (!hasCleanup && typeof cleanup == "function") {
        hasCleanup = true;
      }
      return cleanup;
    });
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i];
          if (typeof cleanup == "function") {
            cleanup();
          } else {
            setRef(refs[i], null);
          }
        }
      };
    }
  };
}
var REACT_LAZY_TYPE = Symbol.for("react.lazy");
var use = React[" use ".trim().toString()];
function isPromiseLike(value) {
  return typeof value === "object" && value !== null && "then" in value;
}
function isLazyComponent(element) {
  return element != null && typeof element === "object" && "$$typeof" in element && element.$$typeof === REACT_LAZY_TYPE && "_payload" in element && isPromiseLike(element._payload);
}
// @__NO_SIDE_EFFECTS__
function createSlot(ownerName) {
  const SlotClone = /* @__PURE__ */ createSlotClone(ownerName);
  const Slot2 = reactExports.forwardRef((props, forwardedRef) => {
    let { children, ...slotProps } = props;
    if (isLazyComponent(children) && typeof use === "function") {
      children = use(children._payload);
    }
    const childrenArray = reactExports.Children.toArray(children);
    const slottable = childrenArray.find(isSlottable);
    if (slottable) {
      const newElement = slottable.props.children;
      const newChildren = childrenArray.map((child) => {
        if (child === slottable) {
          if (reactExports.Children.count(newElement) > 1) return reactExports.Children.only(null);
          return reactExports.isValidElement(newElement) ? newElement.props.children : null;
        } else {
          return child;
        }
      });
      return /* @__PURE__ */ jsxRuntimeExports.jsx(SlotClone, { ...slotProps, ref: forwardedRef, children: reactExports.isValidElement(newElement) ? reactExports.cloneElement(newElement, void 0, newChildren) : null });
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx(SlotClone, { ...slotProps, ref: forwardedRef, children });
  });
  Slot2.displayName = `${ownerName}.Slot`;
  return Slot2;
}
var Slot = /* @__PURE__ */ createSlot("Slot");
// @__NO_SIDE_EFFECTS__
function createSlotClone(ownerName) {
  const SlotClone = reactExports.forwardRef((props, forwardedRef) => {
    let { children, ...slotProps } = props;
    if (isLazyComponent(children) && typeof use === "function") {
      children = use(children._payload);
    }
    if (reactExports.isValidElement(children)) {
      const childrenRef = getElementRef(children);
      const props2 = mergeProps(slotProps, children.props);
      if (children.type !== reactExports.Fragment) {
        props2.ref = forwardedRef ? composeRefs(forwardedRef, childrenRef) : childrenRef;
      }
      return reactExports.cloneElement(children, props2);
    }
    return reactExports.Children.count(children) > 1 ? reactExports.Children.only(null) : null;
  });
  SlotClone.displayName = `${ownerName}.SlotClone`;
  return SlotClone;
}
var SLOTTABLE_IDENTIFIER = Symbol("radix.slottable");
function isSlottable(child) {
  return reactExports.isValidElement(child) && typeof child.type === "function" && "__radixId" in child.type && child.type.__radixId === SLOTTABLE_IDENTIFIER;
}
function mergeProps(slotProps, childProps) {
  const overrideProps = { ...childProps };
  for (const propName in childProps) {
    const slotPropValue = slotProps[propName];
    const childPropValue = childProps[propName];
    const isHandler = /^on[A-Z]/.test(propName);
    if (isHandler) {
      if (slotPropValue && childPropValue) {
        overrideProps[propName] = (...args) => {
          const result = childPropValue(...args);
          slotPropValue(...args);
          return result;
        };
      } else if (slotPropValue) {
        overrideProps[propName] = slotPropValue;
      }
    } else if (propName === "style") {
      overrideProps[propName] = { ...slotPropValue, ...childPropValue };
    } else if (propName === "className") {
      overrideProps[propName] = [slotPropValue, childPropValue].filter(Boolean).join(" ");
    }
  }
  return { ...slotProps, ...overrideProps };
}
function getElementRef(element) {
  var _a2, _b;
  let getter = (_a2 = Object.getOwnPropertyDescriptor(element.props, "ref")) == null ? void 0 : _a2.get;
  let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.ref;
  }
  getter = (_b = Object.getOwnPropertyDescriptor(element, "ref")) == null ? void 0 : _b.get;
  mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.props.ref;
  }
  return element.props.ref || element.ref;
}
const falsyToString = (value) => typeof value === "boolean" ? `${value}` : value === 0 ? "0" : value;
const cx = clsx;
const cva = (base, config) => (props) => {
  var _config_compoundVariants;
  if ((config === null || config === void 0 ? void 0 : config.variants) == null) return cx(base, props === null || props === void 0 ? void 0 : props.class, props === null || props === void 0 ? void 0 : props.className);
  const { variants, defaultVariants } = config;
  const getVariantClassNames = Object.keys(variants).map((variant) => {
    const variantProp = props === null || props === void 0 ? void 0 : props[variant];
    const defaultVariantProp = defaultVariants === null || defaultVariants === void 0 ? void 0 : defaultVariants[variant];
    if (variantProp === null) return null;
    const variantKey = falsyToString(variantProp) || falsyToString(defaultVariantProp);
    return variants[variant][variantKey];
  });
  const propsWithoutUndefined = props && Object.entries(props).reduce((acc, param) => {
    let [key, value] = param;
    if (value === void 0) {
      return acc;
    }
    acc[key] = value;
    return acc;
  }, {});
  const getCompoundVariantClassNames = config === null || config === void 0 ? void 0 : (_config_compoundVariants = config.compoundVariants) === null || _config_compoundVariants === void 0 ? void 0 : _config_compoundVariants.reduce((acc, param) => {
    let { class: cvClass, className: cvClassName, ...compoundVariantOptions } = param;
    return Object.entries(compoundVariantOptions).every((param2) => {
      let [key, value] = param2;
      return Array.isArray(value) ? value.includes({
        ...defaultVariants,
        ...propsWithoutUndefined
      }[key]) : {
        ...defaultVariants,
        ...propsWithoutUndefined
      }[key] === value;
    }) ? [
      ...acc,
      cvClass,
      cvClassName
    ] : acc;
  }, []);
  return cx(base, getVariantClassNames, getCompoundVariantClassNames, props === null || props === void 0 ? void 0 : props.class, props === null || props === void 0 ? void 0 : props.className);
};
const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive: "border-transparent bg-destructive text-destructive-foreground [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Badge({
  className,
  variant,
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot : "span";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Comp,
    {
      "data-slot": "badge",
      className: cn(badgeVariants({ variant }), className),
      ...props
    }
  );
}
const CH1 = "Basic Concepts of Economics and Allocation of Resources";
const CH2 = "Market and Revenue Curves";
const CH3 = "Cost Curves";
const CH4 = "Theory of Price and Output Determination";
const CH5 = "Price Determination of Factors of Production";
const CH6 = "Banking and Monetary Policy";
const CH7 = "Government Finance";
const CH8 = "International Trade";
const CH9 = "Poverty, Inequality, Unemployment and Human Resources";
const CH10 = "Foreign Trade and Foreign Employment of Nepal";
const CH11 = "Development Planning in Nepal";
const CH12 = "Sustainable Development";
const CH13 = "Review of Basic Subject Matter of Statistics";
const CH14 = "Data Collection";
const CH15 = "Measures of Dispersion";
const CH16 = "Index Number";
const SAMPLE_QUESTIONS = [
  // ── Chapter 1 — Very Short (1 mark) ──────────────────────────────────────
  {
    id: "ch1-vs1",
    chapter: CH1,
    questionType: "ShortAnswer",
    text: "What is meant by scarcity?",
    correctAnswer: "Scarcity refers to the limited availability of resources relative to unlimited human wants and needs.",
    explanation: "Scarcity is the fundamental problem of economics. Because resources (land, labour, capital) are finite while human desires are infinite, every society must decide how best to allocate what it has.",
    marks: 1
  },
  {
    id: "ch1-vs2",
    chapter: CH1,
    questionType: "ShortAnswer",
    text: "What do you understand by choice?",
    correctAnswer: "Choice refers to the decision-making process of selecting among alternative uses of scarce resources to satisfy wants.",
    explanation: "Because resources are scarce, individuals and societies cannot have everything they want. They must choose, and every choice means giving up something else — giving rise to opportunity cost.",
    marks: 1
  },
  {
    id: "ch1-vs3",
    chapter: CH1,
    questionType: "ShortAnswer",
    text: "Define opportunity cost.",
    correctAnswer: "Opportunity cost is the value of the next best alternative foregone when a choice is made between alternatives.",
    explanation: "For example, if a student spends time studying Economics instead of playing cricket, the opportunity cost is the enjoyment and benefit of playing cricket.",
    marks: 1
  },
  {
    id: "ch1-vs4",
    chapter: CH1,
    questionType: "ShortAnswer",
    text: "What is division of labour?",
    correctAnswer: "Division of labour is the specialisation of workers in specific tasks or stages of production to increase efficiency and output.",
    explanation: "Adam Smith illustrated this with a pin factory: workers who each specialise in one step produce far more pins per day than workers each making an entire pin alone.",
    marks: 1
  },
  {
    id: "ch1-vs5",
    chapter: CH1,
    questionType: "ShortAnswer",
    text: "What is allocation of resources?",
    correctAnswer: "Allocation of resources refers to the process of distributing the available scarce resources among competing uses to satisfy maximum needs.",
    explanation: "An economy must decide which goods to produce, how to produce them, and for whom — these are the central allocation questions every economic system must answer.",
    marks: 1
  },
  // ── Chapter 1 — Short (5 marks) ───────────────────────────────────────────
  {
    id: "ch1-s1",
    chapter: CH1,
    questionType: "ShortAnswer",
    text: "What is a socialist economy? Explain its four main characteristics.",
    correctAnswer: "A socialist economy is one where the means of production are owned by the state or community. Four main characteristics: (1) Public ownership of resources; (2) Central planning by the government; (3) Production based on social needs, not profit; (4) Equal distribution of income and wealth.",
    explanation: "Examples include the former USSR and Cuba. Central planning allows the government to direct resources toward social priorities, but critics argue it can reduce individual incentives and lead to inefficiencies.",
    marks: 5
  },
  {
    id: "ch1-s2",
    chapter: CH1,
    questionType: "ShortAnswer",
    text: "What is a capitalist economy? Describe its key features.",
    correctAnswer: "A capitalist economy is one where the means of production are privately owned and market forces determine production and prices. Key features: (1) Private ownership of resources; (2) Price mechanism guides production; (3) Profit motive drives decisions; (4) Free competition among producers; (5) Minimal government interference.",
    explanation: "The USA is a classic example. The price mechanism (the 'invisible hand' described by Adam Smith) signals producers what to make and consumers what to buy, coordinating millions of decisions without central direction.",
    marks: 5
  },
  {
    id: "ch1-s3",
    chapter: CH1,
    questionType: "ShortAnswer",
    text: "What are the main features of a mixed economy?",
    correctAnswer: "A mixed economy combines elements of both capitalism and socialism. Main features: (1) Co-existence of public and private sectors; (2) Price mechanism with government regulation; (3) Government provides public goods and services; (4) Both profit motive and social welfare are considered; (5) Government corrects market failures.",
    explanation: "India is a prime example of a mixed economy. The public sector handles strategic industries while the private sector drives consumer markets, with government regulation ensuring fair competition and welfare.",
    marks: 5
  },
  // ── Chapter 2 — Very Short (1 mark) ──────────────────────────────────────
  {
    id: "ch2-vs1",
    chapter: CH2,
    questionType: "ShortAnswer",
    text: "What is average revenue?",
    correctAnswer: "Average Revenue (AR) is the revenue earned per unit of output sold. AR = TR/Q. It is equal to the price per unit at which a good is sold.",
    explanation: "Under perfect competition, AR = Price = MR. Under imperfect competition, AR is the price on the demand curve and is greater than MR.",
    marks: 1
  },
  {
    id: "ch2-vs2",
    chapter: CH2,
    questionType: "ShortAnswer",
    text: "What is total revenue?",
    correctAnswer: "Total Revenue (TR) is the total income earned by a firm from the sale of its output. TR = Price × Quantity sold.",
    explanation: "TR rises when more units are sold at a given price (perfect competition). TR is maximum when MR = 0, and falls when MR becomes negative.",
    marks: 1
  },
  {
    id: "ch2-vs3",
    chapter: CH2,
    questionType: "ShortAnswer",
    text: "Why do AR and MR curves slope downward under imperfect competition?",
    correctAnswer: "Under imperfect competition, a firm must lower its price to sell more units. Since AR = Price, the AR curve slopes downward. MR falls faster than AR because to sell an extra unit at a lower price, the reduced price applies to all previous units too.",
    explanation: "This is due to the downward-sloping demand curve faced by imperfect competitors. The relationship is: MR = AR(1 − 1/e), so as elasticity falls, MR falls below AR.",
    marks: 1
  },
  {
    id: "ch2-vs4",
    chapter: CH2,
    questionType: "ShortAnswer",
    text: "If a farmer sells 35 units and earns Rs. 750, find AR.",
    correctAnswer: "AR = TR ÷ Q = 750 ÷ 35 ≈ Rs. 21.43 per unit.",
    explanation: "AR = Total Revenue / Quantity = 750/35 ≈ 21.43. This means the farmer receives approximately Rs. 21.43 for each unit sold.",
    marks: 1
  },
  // ── Chapter 2 — Short and Long (5/8 marks) ────────────────────────────────
  {
    id: "ch2-l1",
    chapter: CH2,
    questionType: "LongAnswer",
    text: "Describe the relationship between TR, AR and MR under monopoly.",
    correctAnswer: "Under monopoly: (1) TR first increases, reaches a maximum when MR = 0, then decreases as MR becomes negative. (2) AR (= Price) continuously falls as output increases because the monopolist faces a downward-sloping demand curve. (3) MR falls at twice the rate of AR and lies below the AR curve. (4) When TR is maximum, MR = 0. (5) When TR is falling, MR is negative.",
    explanation: "A monopolist is a price-maker and faces the entire market demand curve. To sell more, it must lower the price for all units, causing MR to fall faster than AR. A profit-maximising monopolist produces where MR = MC, not where TR is maximum.",
    marks: 8
  },
  {
    id: "ch2-l2",
    chapter: CH2,
    questionType: "LongAnswer",
    text: "Complete the table and draw AR and MR curves under perfect competition.",
    correctAnswer: "Under perfect competition, the price is constant (set by the market). If price = Rs. 10: Q=1: TR=10, AR=10, MR=10; Q=2: TR=20, AR=10, MR=10; Q=3: TR=30, AR=10, MR=10; Q=4: TR=40, AR=10, MR=10; Q=5: TR=50, AR=10, MR=10. Both AR and MR are equal to the constant price and form a horizontal straight line parallel to the X-axis.",
    explanation: "A perfectly competitive firm is a price-taker. It sells every additional unit at the same market price, so AR = MR = Price always. TR is a straight line through the origin with slope equal to price.",
    marks: 8
  },
  // ── Chapter 3 — Very Short (1 mark) ──────────────────────────────────────
  {
    id: "ch3-vs1",
    chapter: CH3,
    questionType: "ShortAnswer",
    text: "Define marginal cost.",
    correctAnswer: "Marginal Cost (MC) is the addition to total cost when one more unit of output is produced. MC = TC_n − TC_(n−1), or MC = ΔTVC/ΔQ.",
    explanation: "MC reflects only variable costs since fixed costs do not change with output. The MC curve is U-shaped due to the Law of Variable Proportions.",
    marks: 1
  },
  {
    id: "ch3-vs2",
    chapter: CH3,
    questionType: "ShortAnswer",
    text: "Define average cost.",
    correctAnswer: "Average Cost (AC) is the cost per unit of output. AC = TC/Q. It can also be written as AC = AFC + AVC.",
    explanation: "AC is also called Average Total Cost (ATC). It is U-shaped because AFC continuously falls while AVC first falls then rises. The MC curve cuts the AC curve at its minimum point.",
    marks: 1
  },
  {
    id: "ch3-vs3",
    chapter: CH3,
    questionType: "ShortAnswer",
    text: "Why does AFC decrease continuously?",
    correctAnswer: "Average Fixed Cost (AFC) decreases continuously because total fixed cost (TFC) remains constant regardless of output level. As output increases, the same fixed cost is spread over more units, so AFC = TFC/Q keeps falling.",
    explanation: "AFC can never become zero because TFC is always positive. The AFC curve is a rectangular hyperbola, falling steeply at first and then more gradually but never touching the X-axis.",
    marks: 1
  },
  {
    id: "ch3-vs4",
    chapter: CH3,
    questionType: "ShortAnswer",
    text: "What is variable cost?",
    correctAnswer: "Variable cost (TVC) is the cost that changes with the level of output. It increases as production increases and is zero when output is zero. Examples include raw materials, power, and wages of daily-wage workers.",
    explanation: "Unlike fixed costs, variable costs are avoidable in the short run by shutting down. The TVC curve starts from the origin and is S-shaped — initially rising slowly (increasing returns) and then rapidly (diminishing returns).",
    marks: 1
  },
  {
    id: "ch3-vs5",
    chapter: CH3,
    questionType: "ShortAnswer",
    text: "Given TC = 80 + 50Q + 10Q², find fixed cost.",
    correctAnswer: "Fixed Cost = Rs. 80. The fixed cost is the constant term in the TC function that does not depend on Q. When Q = 0, TC = 80.",
    explanation: "In a TC function of the form TC = a + bQ + cQ², 'a' is the Total Fixed Cost (TFC) because it exists even when output Q = 0. Here a = 80, so TFC = Rs. 80.",
    marks: 1
  },
  // ── Chapter 3 — Short and Long (5/8 marks) ────────────────────────────────
  {
    id: "ch3-s1",
    chapter: CH3,
    questionType: "ShortAnswer",
    text: "Show the relationship between AC and MC.",
    correctAnswer: "Relationship between AC and MC: (1) When MC < AC, AC is falling. (2) When MC = AC, AC is at its minimum — MC cuts AC at its lowest point. (3) When MC > AC, AC is rising. Both curves are U-shaped. MC reaches its minimum before AC.",
    explanation: "MC is the derivative of TC while AC = TC/Q. The MC curve always passes through the minimum point of the AC curve — similar to how an average falls when a new value is below it and rises when above.",
    marks: 5
  },
  {
    id: "ch3-s2",
    chapter: CH3,
    questionType: "ShortAnswer",
    text: "Explain the relationship among TFC, TVC and TC.",
    correctAnswer: "Relationship: (1) TC = TFC + TVC. (2) TFC remains constant at all output levels — its graph is a horizontal straight line. (3) TVC starts from zero and increases with output in an S-shape. (4) TC curve has the same shape as TVC but starts from TFC (not zero) and is always above TVC by the amount of TFC.",
    explanation: "At zero output, TVC = 0 but TFC > 0, so TC = TFC. As output increases, TVC rises and TC rises by the same amount. The TC and TVC curves are parallel throughout.",
    marks: 5
  },
  {
    id: "ch3-s3",
    chapter: CH3,
    questionType: "ShortAnswer",
    text: "Complete the table and draw AC and MC curves.",
    correctAnswer: "Typical cost table (TFC = 60): Q=1: TVC=40, TC=100, AC=100, MC=40; Q=2: TVC=70, TC=130, AC=65, MC=30; Q=3: TVC=90, TC=150, AC=50, MC=20; Q=4: TVC=130, TC=190, AC=47.5, MC=40; Q=5: TVC=200, TC=260, AC=52, MC=70. Both AC and MC are U-shaped. MC reaches minimum before AC and cuts AC at its minimum point.",
    explanation: "AC = TC/Q; MC = Change in TC for one more unit. The U-shape arises from the Law of Variable Proportions. Always plot MC and AC on the same axes to show their intersection at AC minimum.",
    marks: 5
  },
  // ── Chapter 4 — Very Short (1 mark) ──────────────────────────────────────
  {
    id: "ch4-vs1",
    chapter: CH4,
    questionType: "ShortAnswer",
    text: "What is perfect competition?",
    correctAnswer: "Perfect competition is a market structure with a large number of buyers and sellers trading a homogeneous product, where no single participant can influence the market price.",
    explanation: "Key features: many buyers and sellers, identical products, free entry and exit, perfect information, and firms are price-takers. The market price is determined by industry supply and demand.",
    marks: 1
  },
  {
    id: "ch4-vs2",
    chapter: CH4,
    questionType: "ShortAnswer",
    text: "What is monopoly?",
    correctAnswer: "Monopoly is a market structure in which there is a single seller of a commodity with no close substitutes, who has complete control over the market supply and price.",
    explanation: "The monopolist is a price-maker facing a downward-sloping demand curve. Barriers to entry prevent competitors from entering. Examples include public utilities like electricity and water supply.",
    marks: 1
  },
  {
    id: "ch4-vs3",
    chapter: CH4,
    questionType: "ShortAnswer",
    text: "What is a firm?",
    correctAnswer: "A firm is a business unit that organises factors of production — land, labour, capital, and entrepreneurship — to produce goods or services with the objective of earning profit.",
    explanation: "A firm is the basic unit of production in an economy. It makes decisions about what to produce, how much to produce, and at what price to sell. The firm's goal is typically profit maximisation.",
    marks: 1
  },
  // ── Chapter 4 — Short and Long (5/8 marks) ────────────────────────────────
  {
    id: "ch4-s1",
    chapter: CH4,
    questionType: "ShortAnswer",
    text: "What are the features of perfect competition?",
    correctAnswer: "Features: (1) Large number of buyers and sellers. (2) Homogeneous product — identical goods. (3) Free entry and exit. (4) Perfect knowledge — full information on prices. (5) Perfect mobility of factors. (6) No transport cost — uniform price. (7) Firms are price-takers.",
    explanation: "In practice, perfect competition rarely exists but provides a useful benchmark. Agricultural markets come closest. Under perfect competition, long-run equilibrium ensures zero economic profit and maximum efficiency.",
    marks: 5
  },
  {
    id: "ch4-s2",
    chapter: CH4,
    questionType: "ShortAnswer",
    text: "Explain the features of monopoly.",
    correctAnswer: "Features: (1) Single seller supplying the entire market. (2) No close substitutes. (3) Barriers to entry — legal patents, high capital, natural advantages. (4) Price-maker. (5) Downward-sloping demand curve. (6) Price discrimination possible. (7) MR < AR always (except first unit).",
    explanation: "Natural monopolies arise where one large firm can supply the whole market more cheaply than multiple firms. Governments often regulate monopolies to prevent exploitation of consumers.",
    marks: 5
  },
  {
    id: "ch4-l1",
    chapter: CH4,
    questionType: "LongAnswer",
    text: "How are price and output determined under monopoly (MR–MC approach)?",
    correctAnswer: "Under monopoly: (1) The monopolist faces a downward-sloping AR curve with MR below it. (2) Profit is maximised where MR = MC and MC is rising. (3) Equilibrium output Q* is read from the MR = MC intersection. (4) Price P* is found from the AR (demand) curve at Q*. (5) P* > MC, so the monopolist earns supernormal profits. (6) Unlike perfect competition, the monopolist does not produce at minimum AC — leading to allocative and productive inefficiency.",
    explanation: "The monopolist chooses Q where MR = MC, then charges the maximum price the market will bear (read from AR curve). This typically leads to higher price and lower output than under perfect competition.",
    marks: 8
  },
  {
    id: "ch4-l2",
    chapter: CH4,
    questionType: "LongAnswer",
    text: "How are price and output determined under perfect competition?",
    correctAnswer: "Under perfect competition: (1) Industry equilibrium — market price set by intersection of industry supply and demand. (2) Firm equilibrium — each price-taking firm produces where P = MR = MC. (3) Short-run: firms may earn supernormal profit or losses. (4) Long-run: free entry/exit drives economic profit to zero. Long-run equilibrium: P = MR = MC = minimum AC. (5) P = MC ensures allocative efficiency; P = minimum AC ensures productive efficiency in the long run.",
    explanation: "The key difference from monopoly is that in the long run, perfect competition drives economic profit to zero. Graphically, the firm's horizontal demand line (P = AR = MR) is tangent to the AC curve at its minimum in long-run equilibrium.",
    marks: 8
  },
  // ── Chapter 5 — Very Short (1 mark) ──────────────────────────────────────
  {
    id: "ch5-vs1",
    chapter: CH5,
    questionType: "ShortAnswer",
    text: "What is gross interest?",
    correctAnswer: "Gross interest is the total payment made by a borrower to a lender, which includes net (pure) interest plus additional payments for risk, inconvenience, and management charges.",
    explanation: "Gross Interest = Net Interest + Risk premium + Inconvenience allowance + Management charges. It is the interest actually observed in the market.",
    marks: 1
  },
  {
    id: "ch5-vs2",
    chapter: CH5,
    questionType: "ShortAnswer",
    text: "What is net interest?",
    correctAnswer: "Net interest (or pure interest) is the payment made purely for the use of capital, excluding compensation for risk, inconvenience, and management. It is the reward for abstaining from present consumption.",
    explanation: "Net interest is a theoretical concept representing the pure reward for the supply of loanable funds. In reality, all observable market interest rates are gross interest rates.",
    marks: 1
  },
  {
    id: "ch5-vs3",
    chapter: CH5,
    questionType: "ShortAnswer",
    text: "What is meant by money wage and real wage?",
    correctAnswer: "Money wage (nominal wage) is the amount of money a worker receives for their labour. Real wage is the purchasing power of that money wage — the quantity of goods and services that the money wage can buy.",
    explanation: "Real Wage = Money Wage / Price Level. If prices rise faster than money wages, real wages fall even if money wages rise. Real wage is the better indicator of a worker's standard of living.",
    marks: 1
  },
  {
    id: "ch5-vs4",
    chapter: CH5,
    questionType: "ShortAnswer",
    text: "What is economic rent and contract rent?",
    correctAnswer: "Economic rent is the surplus earned by a factor of production over its transfer earnings (minimum supply price). Contract rent is the actual payment made by a tenant to a landlord as agreed in a lease or contract.",
    explanation: "Economic rent can be earned by any factor with inelastic supply, not just land. Contract rent may include payment for land improvements and may differ from pure economic rent.",
    marks: 1
  },
  {
    id: "ch5-vs5",
    chapter: CH5,
    questionType: "ShortAnswer",
    text: "Why is land called a non-marginal factor?",
    correctAnswer: "Land is called a non-marginal factor because its total supply is fixed and perfectly inelastic. Unlike labour or capital, land cannot be produced more or less in response to price changes.",
    explanation: "The supply of land is fixed by nature. No matter how high the rent rises, no new land can be created. This perfectly inelastic supply means all rent earned by land is economic rent (surplus).",
    marks: 1
  },
  // ── Chapter 5 — Short and Long (5/8 marks) ────────────────────────────────
  {
    id: "ch5-l1",
    chapter: CH5,
    questionType: "LongAnswer",
    text: "Explain Ricardian theory of rent.",
    correctAnswer: "Ricardian Theory of Rent (David Ricardo): (1) Rent is the payment for the original and indestructible powers of the soil. (2) Superior land earns rent; marginal (no-rent) land earns nothing. (3) Differential rent: rent arises from the difference in productivity between superior and marginal land. (4) As demand grows, less fertile land is brought under cultivation; rent rises on superior land. (5) Rent does not determine price — it is a surplus over costs; price determines rent.",
    explanation: "Ricardo's theory explains rent as a differential surplus. Modern economics extends the concept: economic rent can arise for any factor in inelastic supply. Critics note that land can be improved, so not all its powers are 'original and indestructible.'",
    marks: 8
  },
  {
    id: "ch5-l2",
    chapter: CH5,
    questionType: "LongAnswer",
    text: "Explain classical theory of interest.",
    correctAnswer: "Classical (Loanable Funds) Theory of Interest: (1) Interest is the price paid for the use of loanable funds. (2) Supply of loanable funds comes from savings — savings increase as interest rate rises (upward-sloping supply). (3) Demand for loanable funds comes from borrowers for investment — investment falls as interest rate rises (downward-sloping demand). (4) Equilibrium interest rate is determined by the intersection of demand and supply for loanable funds. (5) Disequilibrium is self-correcting — excess supply lowers rate; excess demand raises it.",
    explanation: "The classical theory treats interest as a real phenomenon determined by saving and investment. Keynes criticised this and proposed the Liquidity Preference Theory. Modern economics combines both in the IS-LM framework.",
    marks: 8
  },
  {
    id: "ch5-s1",
    chapter: CH5,
    questionType: "ShortAnswer",
    text: "Differentiate between money wage and real wage.",
    correctAnswer: "Differences: (1) Money wage is the amount of money received per unit of time; real wage is the quantity of goods and services that money wage can purchase. (2) Money wage does not account for price changes; real wage adjusts for inflation. (3) Formula: Real Wage = Money Wage ÷ Price Level × 100. (4) If money wages rise 5% but prices rise 8%, real wages fall — the worker is worse off despite a nominal raise. (5) Real wage is the true measure of purchasing power and standard of living.",
    explanation: "During inflation, money wages may rise while real wages fall. Governments and trade unions focus on real wage trends when assessing worker welfare.",
    marks: 5
  },
  {
    id: "ch5-s2",
    chapter: CH5,
    questionType: "ShortAnswer",
    text: "Differentiate between economic rent and contract rent.",
    correctAnswer: "Differences: (1) Economic rent is the surplus payment to a factor over its transfer earnings; contract rent is the actual rent paid by a tenant to a landlord per legal agreement. (2) Economic rent is theoretical and applicable to any factor; contract rent is a practical market payment for land/property. (3) Contract rent may include payment for land improvements, wear and tear, and landlord services — beyond pure economic rent. (4) Contract rent can be regulated by government (rent control); economic rent is a market concept.",
    explanation: "Modern rent theory extends economic rent to all factors: a star athlete's salary above their next best alternative income is 'economic rent.' Contract rent is simply what is written in the lease agreement.",
    marks: 5
  },
  // ── Chapter 6 — Very Short (1 mark) ──────────────────────────────────────
  {
    id: "ch6-vs1",
    chapter: CH6,
    questionType: "ShortAnswer",
    text: "What is a commercial bank?",
    correctAnswer: "A commercial bank is a financial institution that accepts deposits from the public, provides loans and advances, and performs various financial services with the objective of earning profit.",
    explanation: "Commercial banks are the backbone of the financial system. They create credit through the money multiplier process, facilitate payments, and channel savings into productive investment.",
    marks: 1
  },
  {
    id: "ch6-vs2",
    chapter: CH6,
    questionType: "ShortAnswer",
    text: "What is capital market and money market?",
    correctAnswer: "Capital market is the market for long-term funds (maturity over one year) such as shares, bonds, and debentures. Money market is the market for short-term funds (maturity up to one year) such as treasury bills, commercial paper, and call money.",
    explanation: "Capital markets fund long-term investment by businesses. Money markets provide liquidity to banks and governments for short-term needs.",
    marks: 1
  },
  {
    id: "ch6-vs3",
    chapter: CH6,
    questionType: "ShortAnswer",
    text: "What is monetary policy?",
    correctAnswer: "Monetary policy is the policy of the central bank to control the supply of money and credit in the economy through instruments like bank rate, repo rate, CRR, SLR, and open market operations, to achieve price stability and economic growth.",
    explanation: "Monetary policy can be expansionary (lower rates, increase money supply to boost growth) or contractionary (higher rates, reduce money supply to curb inflation).",
    marks: 1
  },
  // ── Chapter 6 — Short and Long (5/8 marks) ────────────────────────────────
  {
    id: "ch6-l1",
    chapter: CH6,
    questionType: "LongAnswer",
    text: "Explain the functions of central bank and commercial banks.",
    correctAnswer: "Functions of Central Bank: (1) Issue of currency notes — monopoly of note issue. (2) Banker to the government. (3) Banker's bank — holds reserves of commercial banks. (4) Lender of last resort. (5) Controller of credit through monetary policy tools. (6) Custodian of foreign exchange reserves. Functions of Commercial Banks: (1) Accepting deposits — current, savings, fixed. (2) Lending — loans, overdrafts, cash credit. (3) Credit creation through money multiplier. (4) Agency services — transfer of funds, collection of cheques. (5) General utility services — locker facilities, foreign exchange.",
    explanation: "Central banks focus on macroeconomic stability. Commercial banks interact directly with the public and businesses. Together, they form the two-tier banking system that drives financial intermediation.",
    marks: 8
  },
  {
    id: "ch6-s1",
    chapter: CH6,
    questionType: "ShortAnswer",
    text: "Describe the features of capital market and money market.",
    correctAnswer: "Capital Market Features: (1) Long-term securities (maturity > 1 year). (2) Instruments: equity shares, debentures, long-term bonds. (3) Higher risk but potentially higher returns. (4) Regulated by SEBI/SEBON. Money Market Features: (1) Short-term instruments (maturity ≤ 1 year). (2) Instruments: treasury bills, commercial paper, call money. (3) Low risk, high liquidity. (4) Ensures day-to-day liquidity for the banking system.",
    explanation: "Capital markets mobilise long-term savings for economic development. Money markets ensure short-term liquidity and implement monetary policy. Both are essential for a well-functioning financial system.",
    marks: 5
  },
  {
    id: "ch6-l2",
    chapter: CH6,
    questionType: "LongAnswer",
    text: "Explain the importance of banking system.",
    correctAnswer: "Importance: (1) Mobilisation of savings — banks channel idle savings into productive investment. (2) Credit creation — through the multiplier process, banks expand money supply. (3) Payment and settlement — facilitate domestic and international transactions. (4) Support to trade and industry — loans and letters of credit enable businesses. (5) Implementation of monetary policy. (6) Financial inclusion — banking services reach rural and low-income populations. (7) Foreign exchange services. (8) Employment generation.",
    explanation: "A strong banking system is a prerequisite for economic development. Nepal's banking sector reform and expansion of cooperative banks have significantly improved rural credit access.",
    marks: 8
  },
  // ── Chapter 7 — Very Short (1 mark) ──────────────────────────────────────
  {
    id: "ch7-vs1",
    chapter: CH7,
    questionType: "ShortAnswer",
    text: "What are examples of indirect tax?",
    correctAnswer: "Examples of indirect tax include Goods and Services Tax (GST), Value Added Tax (VAT), customs duty (import tax), excise duty (on manufactured goods), and sales tax.",
    explanation: "Indirect taxes are paid by consumers indirectly through the price of goods. The producer or seller collects the tax and passes it to the government. The tax burden can be shifted.",
    marks: 1
  },
  {
    id: "ch7-vs2",
    chapter: CH7,
    questionType: "ShortAnswer",
    text: "What is government borrowing?",
    correctAnswer: "Government borrowing is the process by which the government raises funds by issuing bonds, treasury bills, or taking loans from domestic sources (internal borrowing) or from foreign governments and institutions (external borrowing) to finance budget deficits.",
    explanation: "Government borrowing creates public debt. Internal borrowing may crowd out private investment. External borrowing brings in foreign exchange but creates repayment obligations in foreign currency.",
    marks: 1
  },
  {
    id: "ch7-vs3",
    chapter: CH7,
    questionType: "ShortAnswer",
    text: "What is government budget?",
    correctAnswer: "A government budget is an annual financial statement that shows the estimated receipts (revenue) and expenditures of the government for a financial year. It presents the government's plan for resource mobilisation and allocation.",
    explanation: "A balanced budget means revenues equal expenditures. A surplus budget means revenues exceed expenditure. A deficit budget means expenditures exceed revenues.",
    marks: 1
  },
  {
    id: "ch7-vs4",
    chapter: CH7,
    questionType: "ShortAnswer",
    text: "What are sources of internal and external borrowing?",
    correctAnswer: "Internal borrowing sources: treasury bills, government bonds, borrowing from central bank, commercial banks, and provident funds. External borrowing sources: World Bank, IMF, Asian Development Bank (ADB), bilateral loans from foreign governments, and commercial borrowings from foreign banks.",
    explanation: "Internal borrowing recycles funds within the country; external borrowing brings foreign exchange but may create debt dependency. Developing countries like Nepal rely heavily on concessional external loans for development projects.",
    marks: 1
  },
  // ── Chapter 7 — Short and Long (5/8 marks) ────────────────────────────────
  {
    id: "ch7-s1",
    chapter: CH7,
    questionType: "ShortAnswer",
    text: "Explain the sources of government revenue.",
    correctAnswer: "Tax Revenue: (1) Direct taxes — income tax, corporate tax, wealth tax. (2) Indirect taxes — GST, VAT, customs duty, excise duty. Non-Tax Revenue: (1) Fees and charges for government services. (2) Fines and penalties. (3) Profits from public enterprises. (4) Grants-in-aid from foreign governments. (5) Interest receipts on government loans. (6) Rent from government property.",
    explanation: "Tax revenue is the dominant source for most governments. In Nepal and India, GST/VAT is the largest single revenue source. Non-tax revenue is generally smaller and less predictable.",
    marks: 5
  },
  {
    id: "ch7-s2",
    chapter: CH7,
    questionType: "ShortAnswer",
    text: "Explain the importance of public finance.",
    correctAnswer: "Importance: (1) Resource allocation — government allocates resources to public goods that the market under-provides. (2) Income redistribution — progressive taxes and transfer payments reduce inequality. (3) Economic stabilisation — fiscal policy controls inflation and unemployment. (4) Economic development — public investment in infrastructure, health, and education. (5) Social welfare — funding of healthcare and poverty alleviation. (6) Market failure correction — subsidies and taxes correct externalities. (7) Defence and law & order.",
    explanation: "Public finance studies how governments raise money and spend it. In developing countries, well-managed public finances are critical for poverty reduction and development.",
    marks: 5
  },
  {
    id: "ch7-l1",
    chapter: CH7,
    questionType: "LongAnswer",
    text: "Discuss advantages and disadvantages of direct and indirect taxes.",
    correctAnswer: "Direct Taxes — Advantages: (1) Equitable — based on ability to pay (progressive). (2) Reduces inequality. (3) Predictable revenue. (4) Promotes civic consciousness. Disadvantages: (1) Tax evasion possible. (2) Discourages saving and investment. (3) Administrative complexity. (4) Narrow base. Indirect Taxes — Advantages: (1) Broad base — everyone who buys pays. (2) Difficult to evade. (3) Flexible rate adjustment. (4) Can discourage harmful goods (sin taxes). Disadvantages: (1) Regressive — poor pay higher proportion of income. (2) Inflationary. (3) Distorts resource allocation.",
    explanation: "Most economies use a combination of direct and indirect taxes. India's shift to GST unified multiple indirect taxes to improve efficiency while maintaining progressivity through exempt/zero-rated goods for the poor.",
    marks: 8
  },
  {
    id: "ch7-l2",
    chapter: CH7,
    questionType: "LongAnswer",
    text: "What is budget? Explain the process of budget formulation.",
    correctAnswer: "A budget is an annual financial plan showing estimated revenue and expenditure for the coming financial year. Formulation process: (1) Budget circular — Finance Ministry issues guidelines to all ministries. (2) Departmental estimates — each ministry prepares revenue and expenditure estimates. (3) Pre-budget consultations — with economists, industry, trade unions. (4) Scrutiny by Finance Ministry — review for consistency with fiscal targets. (5) Cabinet approval — Council of Ministers approves the draft. (6) Budget presentation — Finance Minister presents in Parliament. (7) Parliamentary approval — appropriation bills and Finance Bill voted on. (8) Implementation — departments execute approved plans.",
    explanation: "In Nepal, the budget is presented by the Finance Minister in Parliament before mid-July. The process involves the National Planning Commission. Zero-based budgeting and performance-based budgeting are modern reforms being adopted.",
    marks: 8
  },
  // ── Chapter 8 — Very Short (1 mark) ──────────────────────────────────────
  {
    id: "ch8-vs1",
    chapter: CH8,
    questionType: "ShortAnswer",
    text: "What is balance of payment?",
    correctAnswer: "Balance of payment (BOP) is a systematic record of all economic transactions between the residents of a country and the rest of the world during a given period, including trade in goods, services, and capital flows.",
    explanation: "BOP has two main accounts: Current Account (trade in goods and services) and Capital Account (capital and financial flows). The BOP always balances in an accounting sense.",
    marks: 1
  },
  {
    id: "ch8-vs2",
    chapter: CH8,
    questionType: "ShortAnswer",
    text: "What is free trade?",
    correctAnswer: "Free trade is a policy under which countries engage in international trade without restrictions such as tariffs, quotas, or subsidies, allowing goods and services to flow freely across borders based on comparative advantage.",
    explanation: "Free trade promotes economic efficiency and lowers prices for consumers but may hurt domestic industries exposed to foreign competition. Institutions like WTO promote free trade globally.",
    marks: 1
  },
  {
    id: "ch8-vs3",
    chapter: CH8,
    questionType: "ShortAnswer",
    text: "What is protection?",
    correctAnswer: "Protection is a trade policy in which a country uses tariffs, quotas, subsidies, and other trade barriers to restrict imports and protect domestic industries from foreign competition.",
    explanation: "Protectionism aims to save domestic jobs, develop infant industries, and improve the balance of payments. However, it can lead to higher prices, inefficiency, and trade wars.",
    marks: 1
  },
  // ── Chapter 8 — Short and Long (5/8 marks) ────────────────────────────────
  {
    id: "ch8-l1",
    chapter: CH8,
    questionType: "LongAnswer",
    text: "Explain the importance of international trade.",
    correctAnswer: "Importance: (1) Allows countries to specialise based on comparative advantage — increasing efficiency and total output. (2) Access to goods not produced domestically. (3) Larger markets — firms can achieve economies of scale. (4) Transfer of technology and knowledge. (5) Employment generation in export sectors. (6) Earns foreign exchange needed for imports and debt repayment. (7) Promotes competition, reducing domestic monopoly power. (8) Strengthens diplomatic and political relations between countries.",
    explanation: "International trade is based on the principle of comparative advantage (Ricardo). Even if one country is more efficient at producing everything, both countries benefit from specialisation and trade. Nepal depends heavily on trade for essential goods and foreign exchange.",
    marks: 8
  },
  {
    id: "ch8-l2",
    chapter: CH8,
    questionType: "LongAnswer",
    text: "Explain exchange rate and its types.",
    correctAnswer: "Exchange rate is the price of one currency expressed in terms of another currency. Types: (1) Fixed exchange rate — the government or central bank sets and maintains a fixed rate by intervening in the forex market. (2) Flexible (floating) exchange rate — determined by market forces of supply and demand for currencies; fluctuates freely. (3) Managed float — the exchange rate is mostly market-determined but the central bank intervenes occasionally to prevent excessive fluctuations. (4) Purchasing Power Parity (PPP) rate — based on the relative price levels in two countries.",
    explanation: "Nepal's currency (NPR) is pegged to the Indian Rupee (fixed rate). Most major currencies like USD, EUR, and GBP operate under managed float. Exchange rate fluctuations affect exports, imports, and inflation.",
    marks: 8
  },
  {
    id: "ch8-s1",
    chapter: CH8,
    questionType: "ShortAnswer",
    text: "Discuss the advantages of free trade.",
    correctAnswer: "Advantages: (1) Specialisation based on comparative advantage — higher global output. (2) Lower prices for consumers due to competition. (3) Access to a wider variety of goods and services. (4) Economies of scale — larger market allows bigger production runs. (5) Technology and knowledge transfer from advanced economies. (6) Efficient allocation of global resources. (7) Promotes economic growth and employment in export industries.",
    explanation: "Free trade benefits consumers through lower prices and variety. However, some domestic industries may face intense competition. Countries typically seek a balance between free trade and protecting strategic sectors.",
    marks: 5
  },
  {
    id: "ch8-s2",
    chapter: CH8,
    questionType: "ShortAnswer",
    text: "Differentiate between balance of trade and balance of payment.",
    correctAnswer: "Balance of Trade: records only the visible trade in goods (exports and imports of merchandise). Balance of Payment: a broader concept recording all economic transactions — goods, services, income, and capital flows. BOT is part of the Current Account within BOP. A favourable BOT means exports of goods > imports; a favourable BOP means overall receipts > payments.",
    explanation: "BOP includes BOT plus invisibles (services, remittances, interest) and capital account. A country can have an unfavourable BOT but a favourable BOP if service exports and remittances are large — as is the case for Nepal.",
    marks: 5
  },
  // ── Chapter 9 — Very Short (1 mark) ──────────────────────────────────────
  {
    id: "ch9-vs1",
    chapter: CH9,
    questionType: "ShortAnswer",
    text: "Define relative poverty.",
    correctAnswer: "Relative poverty is a condition where a person or household is poor compared to the average standard of living in their society, even if their basic needs are met. It measures inequality rather than absolute deprivation.",
    explanation: "Relative poverty changes as the overall income of society changes. A person may not be in absolute poverty but can be in relative poverty if their income is significantly below the median income of their country.",
    marks: 1
  },
  {
    id: "ch9-vs2",
    chapter: CH9,
    questionType: "ShortAnswer",
    text: "Define unemployment.",
    correctAnswer: "Unemployment refers to a situation where a person who is willing and able to work at the prevailing wage rate is unable to find a job.",
    explanation: "Types of unemployment include cyclical (due to economic downturns), structural (mismatch of skills), frictional (between jobs), and seasonal (agriculture, tourism). The unemployment rate = (unemployed / labour force) × 100.",
    marks: 1
  },
  {
    id: "ch9-vs3",
    chapter: CH9,
    questionType: "ShortAnswer",
    text: "What is inequality?",
    correctAnswer: "Economic inequality refers to the unequal distribution of income and wealth among individuals or groups in a society. It is measured by tools like the Gini coefficient and Lorenz curve.",
    explanation: "Inequality can be horizontal (between groups) or vertical (within groups). High inequality reduces social mobility, increases poverty, and can lead to social unrest. Governments use progressive taxation and social spending to reduce inequality.",
    marks: 1
  },
  {
    id: "ch9-vs4",
    chapter: CH9,
    questionType: "ShortAnswer",
    text: "Define poverty.",
    correctAnswer: "Poverty is a condition in which a person lacks the financial resources and essentials to maintain a minimum standard of living, including food, clothing, shelter, and healthcare.",
    explanation: "Absolute poverty is measured against a fixed threshold (poverty line). Relative poverty is measured relative to others in society. In Nepal, the poverty line is set by the National Planning Commission based on minimum caloric and non-food requirements.",
    marks: 1
  },
  // ── Chapter 9 — Short and Long (5/8 marks) ────────────────────────────────
  {
    id: "ch9-l1",
    chapter: CH9,
    questionType: "LongAnswer",
    text: "Explain five causes of increasing unemployment.",
    correctAnswer: "Five causes of unemployment: (1) Rapid population growth — labour supply grows faster than job creation, especially in developing countries. (2) Slow economic growth — insufficient investment and output growth means fewer jobs. (3) Lack of education and skills — workers with outdated or irrelevant skills cannot find employment (structural unemployment). (4) Seasonal nature of agriculture — farming provides work only during certain seasons, leaving workers idle otherwise. (5) Technological displacement — automation and mechanisation replace human labour in many industries. Additional causes: capital-intensive production techniques, migration to cities, weak industrial base.",
    explanation: "Nepal faces high unemployment and underemployment, driving large-scale foreign employment (remittances). Structural unemployment is particularly high due to the mismatch between the education system's output and market demand for skilled workers.",
    marks: 8
  },
  {
    id: "ch9-l2",
    chapter: CH9,
    questionType: "LongAnswer",
    text: "Explain the causes of poverty.",
    correctAnswer: "Causes of poverty: (1) Low productivity and income — subsistence farming and informal work pay very little. (2) Unemployment and underemployment — lack of sufficient work. (3) Unequal distribution of assets — land and capital concentrated among few. (4) Low levels of education and health — human capital deficiency traps people in low-paying jobs. (5) Rapid population growth — per capita income and resources fall. (6) Social discrimination — caste, gender, and ethnic barriers exclude groups from economic opportunities. (7) Lack of infrastructure — poor roads, electricity, and water limit economic activity in rural areas. (8) Policy failures — inadequate social safety nets and ineffective poverty programs.",
    explanation: "Poverty in Nepal is concentrated in remote hill and mountain districts, among Dalit communities, and among female-headed households. Remittances have reduced poverty but have not addressed structural causes.",
    marks: 8
  },
  {
    id: "ch9-l3",
    chapter: CH9,
    questionType: "LongAnswer",
    text: "Explain the causes of economic inequality.",
    correctAnswer: "Causes of economic inequality: (1) Unequal distribution of productive assets (land, capital) — wealth begets wealth. (2) Differences in education and skills — higher education leads to higher incomes. (3) Discrimination — gender, caste, and ethnic discrimination create wage gaps. (4) Inheritance — wealth transfers across generations perpetuate inequality. (5) Technological change — skilled workers gain while unskilled lose out. (6) Globalisation — benefits accrue more to capital owners and skilled workers. (7) Weak progressive taxation and social spending — insufficient redistribution. (8) Corruption — elite capture of public resources increases inequality.",
    explanation: "Nepal's Gini coefficient reflects significant inequality. Land reform, access to quality education, anti-discrimination laws, and effective social protection programs are key policy tools for reducing inequality.",
    marks: 8
  },
  // ── Chapter 10 — Very Short (1 mark) ─────────────────────────────────────
  {
    id: "ch10-vs1",
    chapter: CH10,
    questionType: "ShortAnswer",
    text: "What is WTO?",
    correctAnswer: "WTO (World Trade Organisation) is an international organisation that regulates and facilitates international trade between nations, provides a framework for negotiating trade agreements, and resolves trade disputes.",
    explanation: "Established in 1995, the WTO replaced GATT. Nepal became a WTO member in 2004. The WTO promotes free trade, reduces tariffs, and settles disputes through its Dispute Settlement Body.",
    marks: 1
  },
  {
    id: "ch10-vs2",
    chapter: CH10,
    questionType: "ShortAnswer",
    text: "What is remittance?",
    correctAnswer: "Remittance is the money sent by foreign workers (migrants) to their home country. It is a major source of income for many developing countries, including Nepal, where it constitutes a large share of GDP.",
    explanation: "Nepal is one of the highest remittance-receiving countries in the world as a share of GDP. Remittances support household consumption, reduce poverty, and fund imports, but dependence on remittances can be risky.",
    marks: 1
  },
  {
    id: "ch10-vs3",
    chapter: CH10,
    questionType: "ShortAnswer",
    text: "What are the objectives of SAFTA?",
    correctAnswer: "Objectives of SAFTA (South Asian Free Trade Area): (1) Promote and enhance mutual trade and economic cooperation among SAARC nations. (2) Eliminate tariffs and trade barriers among member countries. (3) Promote fair competition and equitable benefits. (4) Create an effective mechanism for regional economic integration.",
    explanation: "SAFTA came into force in 2006 among SAARC members (India, Pakistan, Bangladesh, Sri Lanka, Nepal, Bhutan, Maldives, Afghanistan). It aims to create a free trade zone in South Asia to boost regional trade.",
    marks: 1
  },
  {
    id: "ch10-vs4",
    chapter: CH10,
    questionType: "ShortAnswer",
    text: "What is the full form of SAFTA?",
    correctAnswer: "SAFTA stands for South Asian Free Trade Area.",
    explanation: "SAFTA is the free trade agreement among SAARC (South Asian Association for Regional Cooperation) member countries, signed in 2004 and effective from January 2006.",
    marks: 1
  },
  // ── Chapter 10 — Short and Long (5/8 marks) ───────────────────────────────
  {
    id: "ch10-l1",
    chapter: CH10,
    questionType: "LongAnswer",
    text: "Discuss advantages and disadvantages of foreign employment.",
    correctAnswer: "Advantages: (1) Remittances — significant foreign exchange inflow improving BOP and household income. (2) Reduces unemployment at home — absorbs surplus labour. (3) Skills and technology transfer — returning workers bring new skills. (4) Reduces poverty — remittances directly increase household consumption. (5) Improved living standards for families. Disadvantages: (1) Brain drain — skilled and educated workers leave the country. (2) Social problems — family separation, children without parents. (3) Dependence on remittances — productive sectors remain underdeveloped. (4) Exploitation of workers abroad — poor working conditions, low wages, trafficking risks. (5) Inflationary pressure — remittances increase money supply without increasing domestic production.",
    explanation: "Nepal's foreign employment is primarily in Gulf countries and Malaysia. Remittances comprise over 25% of Nepal's GDP but have not translated into productive domestic investment or industrial development.",
    marks: 8
  },
  {
    id: "ch10-l2",
    chapter: CH10,
    questionType: "LongAnswer",
    text: "Is foreign employment always beneficial? Explain.",
    correctAnswer: "Foreign employment is not always beneficial: Benefits: remittances reduce poverty and finance imports; surplus labour is absorbed; skills are gained. Costs and limitations: (1) Brain drain depletes human capital. (2) Families suffer social and psychological costs of separation. (3) Over-dependence on remittances creates economic vulnerability — if Gulf economies slow, Nepal's economy suffers. (4) Remittances fund consumption, not productive investment. (5) Exploitation and abuse of workers, especially unskilled migrants. (6) Domestic labour shortages in agriculture and construction. Conclusion: Foreign employment provides short-term benefits but does not substitute for domestic development. A balanced approach — regulating migration, protecting workers, and investing remittances productively — is needed.",
    explanation: "This is a classic debate in Nepal's development discourse. While remittances have lifted millions out of poverty, economists argue they have also delayed necessary structural reforms and industrial development.",
    marks: 8
  },
  // ── Chapter 11 — Very Short (1 mark) ─────────────────────────────────────
  {
    id: "ch11-vs1",
    chapter: CH11,
    questionType: "ShortAnswer",
    text: "What is development plan?",
    correctAnswer: "A development plan is a comprehensive, government-designed document outlining the goals, strategies, programmes, and resource allocations for economic and social development over a specified period (usually 3–5 years).",
    explanation: "Nepal has had periodic development plans since the First Five-Year Plan (1956–61). These plans set targets for GDP growth, poverty reduction, infrastructure, health, and education, and guide government spending priorities.",
    marks: 1
  },
  // ── Chapter 11 — Short and Long (5/8 marks) ───────────────────────────────
  {
    id: "ch11-l1",
    chapter: CH11,
    questionType: "LongAnswer",
    text: "Describe any two objectives and three strategies of development planning in Nepal.",
    correctAnswer: "Two Objectives: (1) Economic growth and development — achieving high and sustainable GDP growth to raise per capita income and living standards. (2) Poverty reduction and social inclusion — reducing poverty, inequality, and ensuring benefits reach marginalised groups (women, Dalits, ethnic minorities, rural communities). Three Strategies: (1) Private sector promotion — creating an enabling environment for private investment, deregulation, and public-private partnerships. (2) Agricultural transformation — modernising agriculture through technology, irrigation, and market linkages since most Nepalis depend on farming. (3) Infrastructure development — expanding roads, hydropower, communications, and urban services to connect remote areas and attract investment.",
    explanation: "Nepal's current periodic plan (15th Plan 2019–24) focuses on achieving the vision of 'Prosperous Nepal, Happy Nepali' and graduating from LDC status by 2026. Key priorities include federalism implementation, infrastructure, and human capital development.",
    marks: 8
  },
  // ── Chapter 12 — Very Short (1 mark) ─────────────────────────────────────
  {
    id: "ch12-vs1",
    chapter: CH12,
    questionType: "ShortAnswer",
    text: "Which goals of the United Nations are related to sustainable development?",
    correctAnswer: "The 17 Sustainable Development Goals (SDGs) adopted by the United Nations in 2015 (Agenda 2030) are all related to sustainable development. Key goals include: No Poverty (SDG 1), Zero Hunger (SDG 2), Good Health (SDG 3), Quality Education (SDG 4), Clean Energy (SDG 7), Decent Work (SDG 8), Climate Action (SDG 13), and Life on Land (SDG 15).",
    explanation: "The SDGs replaced the Millennium Development Goals (MDGs) in 2015 and provide a universal blueprint for sustainable development — balancing economic growth, social inclusion, and environmental protection by 2030.",
    marks: 1
  },
  // ── Chapter 13 — Very Short (1 mark) ─────────────────────────────────────
  {
    id: "ch13-vs1",
    chapter: CH13,
    questionType: "ShortAnswer",
    text: "What is statistics in singular sense?",
    correctAnswer: "In the singular sense, statistics refers to the science of collecting, organising, presenting, analysing, and interpreting numerical data to make informed decisions.",
    explanation: "The singular sense of statistics describes the discipline or method — the tools and techniques used to handle data. In the plural sense, 'statistics' refers to the numerical facts themselves (e.g., population statistics).",
    marks: 1
  },
  {
    id: "ch13-vs2",
    chapter: CH13,
    questionType: "ShortAnswer",
    text: "State two importance of statistics in economics.",
    correctAnswer: "Two importance of statistics in economics: (1) Quantitative analysis — statistics helps economists measure economic variables like GDP, inflation, and unemployment, enabling precise analysis. (2) Policy formulation — governments and central banks use statistical data to design and evaluate economic policies such as budgets and monetary policy.",
    explanation: "Without statistics, economics would remain qualitative and imprecise. Index numbers, national income accounts, and surveys all rely on statistical methods to provide actionable economic information.",
    marks: 1
  },
  {
    id: "ch13-vs3",
    chapter: CH13,
    questionType: "ShortAnswer",
    text: "What are the limitations of statistics?",
    correctAnswer: "Limitations of statistics: (1) Deals only with quantitative data — qualitative facts cannot be statistically analysed. (2) Does not deal with individual observations — applies to groups and aggregates. (3) Results depend on sample quality — a biased sample gives misleading conclusions. (4) Can be misused — statistics can be manipulated to mislead.",
    explanation: "As the saying goes: 'There are three kinds of lies: lies, damned lies, and statistics' (often attributed to Disraeli). Careful methodology and transparency are essential to ensure statistical findings are reliable and unbiased.",
    marks: 1
  },
  {
    id: "ch13-vs4",
    chapter: CH13,
    questionType: "ShortAnswer",
    text: "What are the types of data?",
    correctAnswer: "Types of data: (1) Primary data — collected first-hand by the researcher for a specific purpose. (2) Secondary data — collected by someone else and used for a different purpose. (3) Quantitative data — numerical (e.g., income, price). (4) Qualitative data — descriptive (e.g., gender, occupation). (5) Cross-sectional data — collected at one point in time. (6) Time-series data — collected over time.",
    explanation: "Understanding data types is fundamental to choosing the right statistical methods. Primary data is more reliable but costly; secondary data is cheaper but may not perfectly fit the research need.",
    marks: 1
  },
  // ── Chapter 14 — Very Short (1 mark) ─────────────────────────────────────
  {
    id: "ch14-vs1",
    chapter: CH14,
    questionType: "ShortAnswer",
    text: "What is primary data and secondary data?",
    correctAnswer: "Primary data is original data collected first-hand by the researcher through surveys, interviews, or experiments for a specific research purpose. Secondary data is data that has already been collected by someone else and is used by the researcher for a different purpose.",
    explanation: "Primary data is more accurate and relevant but expensive and time-consuming. Secondary data is cheaper and readily available but may not perfectly match the researcher's needs.",
    marks: 1
  },
  {
    id: "ch14-vs2",
    chapter: CH14,
    questionType: "ShortAnswer",
    text: "Why is sampling more economical than census?",
    correctAnswer: "Sampling studies only a part (sample) of the total population instead of every member (census). It saves time, money, and human resources. A well-designed sample can provide accurate results that represent the entire population at a fraction of the cost of a full census.",
    explanation: "Census (complete enumeration) surveys every individual and is very expensive and time-consuming. Sampling methods (random, stratified, systematic) provide reliable estimates at much lower cost, making research feasible for most organisations.",
    marks: 1
  },
  {
    id: "ch14-vs3",
    chapter: CH14,
    questionType: "ShortAnswer",
    text: "Why is primary data more reliable than secondary data?",
    correctAnswer: "Primary data is collected by the researcher directly for the specific purpose of the study, using controlled methods. It is original, up-to-date, and tailored to the exact research question. Secondary data may have been collected for a different purpose, using different definitions and methods, and may be outdated.",
    explanation: "The reliability of primary data depends on the quality of the data collection process. Secondary data may introduce errors if the original definitions, time period, or scope do not match the current research needs.",
    marks: 1
  },
  // ── Chapter 15 — Short (5 marks) ──────────────────────────────────────────
  {
    id: "ch15-s1",
    chapter: CH15,
    questionType: "ShortAnswer",
    text: "Find the value of X if the mean is 35 and the data are: 20, 40, X, 40, 50.",
    correctAnswer: "Mean = Sum of all values / Number of values. 35 = (20 + 40 + X + 40 + 50) / 5. 35 × 5 = 150 + X. 175 = 150 + X. X = 175 − 150 = 25.",
    explanation: "To find the missing value, multiply the mean by the number of observations to get the total sum, then subtract the known values. Here: total required = 35 × 5 = 175; known sum = 20+40+40+50 = 150; so X = 175 − 150 = 25.",
    marks: 5
  },
  {
    id: "ch15-s2",
    chapter: CH15,
    questionType: "ShortAnswer",
    text: "If the arithmetic mean is 22 and the mode is 25, find the value of median.",
    correctAnswer: "Using Karl Pearson's empirical relationship: Mode = 3 Median − 2 Mean. 25 = 3 × Median − 2 × 22. 25 = 3 Median − 44. 3 Median = 25 + 44 = 69. Median = 69 ÷ 3 = 23.",
    explanation: "Karl Pearson established the empirical relationship: Mode ≈ 3 Median − 2 Mean. This holds for moderately skewed distributions. Given Mean = 22 and Mode = 25: Median = (Mode + 2 × Mean) / 3 = (25 + 44) / 3 = 23.",
    marks: 5
  },
  // ── Chapter 16 — Short (5 marks) ──────────────────────────────────────────
  {
    id: "ch16-s1",
    chapter: CH16,
    questionType: "ShortAnswer",
    text: "Explain Laspeyres method.",
    correctAnswer: "Laspeyres Price Index uses base year quantities as weights. Formula: L = (Σ P1Q0 / Σ P0Q0) × 100, where P1 = current year prices, P0 = base year prices, Q0 = base year quantities. Steps: (1) Collect prices and quantities for base year and current year. (2) Calculate P1Q0 (current price × base quantity) for each item. (3) Calculate P0Q0 (base price × base quantity) for each item. (4) Sum both columns and apply the formula. Result shows % change in prices relative to base year, using base year consumption pattern.",
    explanation: "Laspeyres index tends to overestimate inflation because it uses old (base year) quantities and does not account for consumer substitution toward relatively cheaper goods. It is widely used in official CPI calculations because base year data is readily available.",
    marks: 5
  },
  {
    id: "ch16-s2",
    chapter: CH16,
    questionType: "ShortAnswer",
    text: "Explain Paasche method.",
    correctAnswer: "Paasche Price Index uses current year quantities as weights. Formula: P = (Σ P1Q1 / Σ P0Q1) × 100, where P1 = current year prices, P0 = base year prices, Q1 = current year quantities. Steps: (1) Collect prices and quantities for both years. (2) Calculate P1Q1 (current price × current quantity). (3) Calculate P0Q1 (base price × current quantity). (4) Sum both columns and apply the formula.",
    explanation: "Paasche index tends to underestimate inflation because it reflects current consumption patterns where consumers have already shifted to cheaper substitutes. It requires updating quantity data each year, making it more expensive to compute than Laspeyres. Fisher's Ideal Index averages Laspeyres and Paasche to correct their respective biases.",
    marks: 5
  }
];
function useQuestions(chapter) {
  return useQuery({
    queryKey: ["questions", chapter],
    queryFn: () => {
      return SAMPLE_QUESTIONS;
    }
  });
}
function useChapters() {
  const query = useQuery({
    queryKey: ["chapters"],
    queryFn: () => {
      const seen = /* @__PURE__ */ new Set();
      return SAMPLE_QUESTIONS.reduce((acc, q) => {
        if (!seen.has(q.chapter)) {
          seen.add(q.chapter);
          acc.push(q.chapter);
        }
        return acc;
      }, []);
    }
  });
  return { ...query, chapters: query.data ?? [] };
}
function useQuestionsByChapter(chapterName) {
  return useQuery({
    queryKey: ["questions", "byChapter", chapterName],
    queryFn: () => chapterName ? SAMPLE_QUESTIONS.filter((q) => q.chapter === chapterName) : [],
    enabled: !!chapterName
  });
}
export {
  Badge as B,
  ChevronRight as C,
  Slot as S,
  useChapters as a,
  useQuestionsByChapter as b,
  cva as c,
  useQuestions as u
};
