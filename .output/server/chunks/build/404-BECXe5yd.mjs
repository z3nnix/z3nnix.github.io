import { _ as _plugin_vue_export_helper_default, s as server_renderer_exports, v as vue_exports } from '../virtual/entry.mjs';
import 'node:http';
import 'node:https';
import 'node:zlib';
import 'node:stream';
import 'node:buffer';
import 'node:util';
import 'node:url';
import 'node:net';
import 'node:fs';
import 'node:path';
import '../routes/renderer.mjs';
import '../nitro/nitro.mjs';
import 'unhead/server';
import '../_/vue.mjs';
import 'unhead/legacy';
import 'unhead/plugins';
import 'node:events';
import 'node:crypto';
import 'nostics';
import 'vue-bundle-renderer/runtime';
import 'devalue';

// app/pages/404.vue
var _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	_push(`<div${(0, server_renderer_exports.ssrRenderAttrs)(_attrs)}><nav class="site-nav"><h1><a href="/">Zennix</a></h1></nav><main><p>Nothing here. The page you asked for doesn&#39;t exist.</p><p><a href="/">Back to the index.</a></p></main></div>`);
}
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = (0, vue_exports.useSSRContext)();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/404.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _404_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["ssrRender", _sfc_ssrRender]]);

export { _404_default as default };
//# sourceMappingURL=404-BECXe5yd.mjs.map
