import { v as vue_exports, g as useNuxtApp, o as defineProdDiagnostics, x as prodReporters, y as docsBase } from '../virtual/entry.mjs';

// node_modules/.pnpm/unhead@3.5.4_esbuild@0.28.2_rolldown@1.2.19_rollup@4.68.9_vite@8.4.0_@types+node@24.19._f9b5954518bfcee7321baf1799366588/node_modules/unhead/dist/shared/unhead.mZmt1d9n.mjs
// @__NO_SIDE_EFFECTS__
function isUnsafeKey(key) {
	return key === "__proto__" || key === "constructor" || key === "prototype";
}
var isPrim = (v) => !v || typeof v != "object" && typeof v != "function";
function walkResolver(val, resolve, key, skipPrim = !resolve || !!resolve._static) {
	if (key === "_resolver") return val;
	typeof val == "function" && key !== "titleTemplate" && !key?.startsWith("on") && (val = val());
	const v = resolve ? resolve(key, val) : val;
	if (!v || typeof v != "object") return v;
	if (Array.isArray(v)) {
		let out;
		for (let i = 0; i < v.length; i++) {
			const item = v[i], r = skipPrim && isPrim(item) ? item : walkResolver(item, resolve, void 0, skipPrim);
			!out && r !== item && (out = v.slice(0, i)), out && (out[i] = r);
		}
		return out || v;
	}
	if (v.constructor === Object) {
		let next;
		for (const k in v) {
			const unsafe = /* @__PURE__ */ isUnsafeKey(k), child = unsafe ? void 0 : v[k], r = unsafe ? void 0 : skipPrim && isPrim(child) ? child : walkResolver(child, resolve, k, skipPrim);
			if (!next && (unsafe || r !== child)) {
				next = {};
				for (const pk in v) {
					if (pk === k) break;
					next[pk] = v[pk];
				}
			}
			next && !unsafe && (next[k] = r);
		}
		return next || v;
	}
	return v;
}
// @__NO_SIDE_EFFECTS__
function injectHead$1() {
	const instance = (0, vue_exports.hasInjectionContext)() && (0, vue_exports.inject)("usehead");
	if (instance) return instance;
	throw new Error("useHead() was called without provide context, ensure you call it through the setup() function.");
}
// node_modules/.pnpm/@unhead+vue@3.5.4_@oxc-project+types@0.160.0_esbuild@0.28.2_lightningcss@1.33.0_oxc-par_dd84edacf7d76dc190c04a1fa3214e8f/node_modules/@unhead/vue/dist/shared/vue.CRUyf2JW.mjs
var resolveRefs = (_, value) => (0, vue_exports.unref)(value);
function useHead$1(input, options = {}) {
	const head = options.head || /* @__PURE__ */ injectHead$1();
	if (head.ssr) return head.push(input || {}, options);
	const scope = (0, vue_exports.getCurrentScope)();
	if (scope && !scope.active) return {
		patch() {},
		dispose() {},
		_i: -1
	};
	const deactivated = (0, vue_exports.ref)(false);
	if (options.onRendered && scope) {
		const _onRendered = options.onRendered;
		options = {
			...options,
			onRendered: (ctx) => scope.run(() => _onRendered(ctx))
		};
	}
	let entry;
	(0, vue_exports.watchEffect)(() => {
		const i = deactivated.value ? {} : walkResolver(input, resolveRefs);
		if (entry) entry.patch(i);
		else entry = head.push(i, options);
	});
	if ((0, vue_exports.getCurrentInstance)()) ; else if (scope) (0, vue_exports.onScopeDispose)(() => entry.dispose());
	return entry;
}
// node_modules/.pnpm/nuxt@4.7.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.16_supports-color@10.2.2____27bccc4bc901950a4684a8f2d8e10c33/node_modules/nuxt/dist/app/diagnostics/head.js
/**
* E6xxx
* Head / unhead runtime diagnostics.
*/
var unheadDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
// node_modules/.pnpm/nuxt@4.7.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.16_supports-color@10.2.2____27bccc4bc901950a4684a8f2d8e10c33/node_modules/nuxt/dist/head/runtime/composables.js
/**
* Injects the head client from the Nuxt context or Vue inject.
*/
function injectHead(nuxtApp) {
	const nuxt = nuxtApp || useNuxtApp();
	return nuxt.ssrContext?.head || nuxt.runWithContext(() => {
		if ((0, vue_exports.hasInjectionContext)()) {
			const head = (0, vue_exports.inject)("usehead");
			if (!head) throw unheadDiagnostics.NUXT_E6001();
			return head;
		}
	});
}
function useHead(input, options = {}) {
	return useHead$1(input, {
		head: options.head || injectHead(options.nuxt),
		...options
	});
}

export { useHead as u };
//# sourceMappingURL=head-CG21o6p1.mjs.map
