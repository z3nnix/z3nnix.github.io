import { v as vue_exports, s as server_renderer_exports, t as tryUseNuxtApp, a as vforBound } from '../virtual/entry.mjs';
import { p as publicAssetsURL } from '../routes/renderer.mjs';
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

// node_modules/.pnpm/nuxt@4.7.0_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.16_supports-color@10.2.2____27bccc4bc901950a4684a8f2d8e10c33/node_modules/nuxt/dist/app/components/render-list.js
function bound(source) {
	if (typeof source === "number" && source > 1e4 && tryUseNuxtApp()?.ssrContext?.islandContext) return vforBound(source);
	return source;
}
/**
* `ssrRenderList` from `vue/server-renderer`, with numeric sources clamped to
* `MAX_VFOR_LENGTH` while rendering a server component or island.
*
* @internal
*/
function ssrRenderList(source, renderItem) {
	(0, server_renderer_exports.ssrRenderList)(bound(source), renderItem);
}
// \0virtual:public?%2Flain-serial-experiments-lain.gif
var _virtual_public__2Flain_serial_experiments_lain_default = publicAssetsURL("/lain-serial-experiments-lain.gif");
// app/data/site.ts
var site = {
	name: "Zennix",
	github: "z3nnix",
	telegram: "z3nn1x",
	email: "zennix@tuta.io",
	projects: [
		{
			title: "Cinder",
			url: "https://github.com/z3nnix/cinder",
			summary: "A small C-like language with an LLVM backend, written in Ruby and heading towards self-hosting."
		},
		{
			title: "NovariaOS",
			url: "https://github.com/novariaos/novariaos-src",
			summary: "An experimental OS built from scratch where is everything runs in RV64EMU virtual machine."
		},
		{
			title: "Nodebench",
			url: "https://github.com/z3nnix/nodebench",
			summary: "A PS1-style game engine in C: 320x240 rendering, Wren scripts, Nodes, and an in-engine editor."
		},
		{
			title: "Rosewood",
			url: "https://github.com/z3nnix/rosewood",
			summary: "A Wayland desktop that gets matching configs for some apps from a single palette."
		},
		{
			title: "rbake",
			url: "https://github.com/z3nnix/rbake",
			summary: "A packer that turns a Ruby program and its interpreter into one self-contained executable."
		}
	]
};
// app/pages/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ (0, vue_exports.defineComponent)({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${(0, server_renderer_exports.ssrRenderAttrs)(_attrs)}><nav class="site-nav"><h1><a href="/">Zennix</a></h1><ul><li><a href="#work">Work</a></li><li><a href="#contact">Contact</a></li></ul></nav><main><img class="banner"${(0, server_renderer_exports.ssrRenderAttr)("src", _virtual_public__2Flain_serial_experiments_lain_default)} alt="Serial Experiments Lain"><p> Hello! I build operating systems, programming languages, and the tools that connect them. Most of my time goes into low-level code: kernels, compilers, build systems, and desktop environments, usually from scratch and usually in C, Go, or Ruby. I like small, explicit programs I can understand end to end. This page is the short version: what I&#39;ve built, and where to find me. </p><h2 id="contact"> Find me online </h2><ul><li> GitHub: <a${(0, server_renderer_exports.ssrRenderAttr)("href", `https://github.com/${(0, vue_exports.unref)(site).github}`)} target="_blank">${(0, server_renderer_exports.ssrInterpolate)((0, vue_exports.unref)(site).github)}</a></li><li> Telegram: <a${(0, server_renderer_exports.ssrRenderAttr)("href", `https://t.me/${(0, vue_exports.unref)(site).telegram}`)} target="_blank">${(0, server_renderer_exports.ssrInterpolate)((0, vue_exports.unref)(site).telegram)}</a></li><li> Email me: <a${(0, server_renderer_exports.ssrRenderAttr)("href", `mailto:${(0, vue_exports.unref)(site).email}`)}>${(0, server_renderer_exports.ssrInterpolate)((0, vue_exports.unref)(site).email)}</a></li></ul><h2> Solidarity with </h2><ul class="solidarity"><li><span class="emblem"><svg viewBox="60 110 305 350" aria-hidden="true"><path fill="currentColor" d="m118.84 116.11c-4.8312 4.7361-9.4605 9.7442-13.82 15.072-25.316 30.938-39.268 68.176-41.654 106.11 4.4561 4.1273 41.245 36.901 96.697 46.273 59.163 9.9997 75.079-16.063 110.08-13.75 35 2.313 73.75 35 73.75 35l-39.861 121.85c7.6408-2.3668 15.036-5.2039 22.174-8.457l90.381-251.11c-14.75-6.834-42.774-45.615-77.777-50.199s-69.669 34.584-130.92 33.334c-60.085-1.2262-88.002-32.905-89.049-34.117z"></path><path fill="#777777" d="m62.918 244.25 0.13476 0.125c-0.3425 6.1118 0.98821 24.157 19.871 52.375 22.083 33 69.261 45.277 93.334 45.75 25.458 0.5 32.833-4.293 46.5-2.5s27.25 10.5 27.25 10.5l-27.475 82.607c6.5176 0.93887 13.1 1.5206 19.721 1.7617l53.338-149.2s-7.786-9.4328-29.334-9.5859c-33.881-0.24083-39.586 21.917-100.92 14.25s-102.42-46.082-102.42-46.082z"></path></svg></span> Antifascism </li><li><span class="emblem"><svg viewBox="0 0 240 250" aria-hidden="true"><path fill="currentColor" d="m0,162c11-21 30-24 43-19 11,4 21,15 30,27 7,8 23,34 41,21 9-7 2-22-6-27-17-12-26-18-26-35 0-15 23-86 34-129 17,10 23,24 23,36 0,19-30,72-19,89l75-93c11,16 14,27 10,37-11,26-67,65-58,82l91-50c7,19-4,36-17,43-26,14-54,21-54,35h62c-6,17-15,22-25,22-29-2-35-1-46,16-10,15-27,33-53,33C76,250 58,229 45,204 34,183 20,167 0,162z"></path></svg></span> Any human&#39;s right </li><li><span class="emblem"><svg viewBox="2525 480 1480 1160" aria-hidden="true"><g transform="matrix(4.16667,0,0,4.16667,0,0)"><path fill="currentColor" d="M733.051,274.81C733.051,274.81 729.309,273.176 718.965,271.821C718.965,271.821 698.147,270.234 687.049,265.523C687.049,265.523 665.308,257.105 660.049,253.034C660.049,253.034 660.191,253.247 660.462,253.651C664.424,257.314 668.525,261.109 672.937,264.472C668.525,261.109 664.424,257.314 660.462,253.651C662.871,257.445 676.504,277.667 697.161,284.983C697.161,284.983 708.821,289.798 723.683,289.197C723.683,289.197 738.571,287.017 742.642,295.03C742.642,295.03 742.772,294.661 742.918,294.046C743.79,290.749 745.489,279.863 733.051,274.81Z"></path><path fill="currentColor" d="M705.058,350.724C705.058,350.724 696.207,374.222 687.114,380.163C687.114,380.163 680.608,385.561 670.562,384.976C669.752,384.913 668.933,384.846 668.085,384.705C668.085,384.705 677.181,389.79 693.765,389.112C693.765,389.112 711.437,388.369 716.186,368.231C716.186,368.231 721.84,337.863 731.481,332.775C731.481,332.775 730.871,332.677 729.853,332.648C725.507,332.572 713.2,333.97 705.058,350.724Z"></path><path fill="currentColor" d="M855.96,295.029C837.514,289.535 825.165,292.544 825.165,292.544C812.786,295.806 804.001,301.637 800.678,304.081C799.723,304.8 799.181,305.236 799.181,305.236C816.439,301.232 835.134,312.118 835.134,312.118C850.736,319.518 869.288,316.706 869.288,316.706C913.963,308.499 936.481,275.355 937.335,274.097C937.366,274.066 937.369,274.033 937.369,274.033C925.126,283.401 900.332,291.706 900.332,291.706C879.705,300.892 855.96,295.029 855.96,295.029Z"></path><path fill="currentColor" d="M835.34,236.481C835.34,236.481 851.088,222.976 865.397,218.604C865.397,218.604 865.054,218.101 863.929,217.633C862.616,217.08 860.161,216.612 855.898,217.324C855.898,217.324 848.773,218.502 837.548,215.564C837.548,215.564 809.997,209.588 797.108,227.467C797.108,227.467 787.723,239.261 779.546,259.073C779.546,259.073 764.545,290.474 744.309,303.235C744.309,303.235 723.067,319.613 694.174,323.717C694.174,323.717 670.028,328.203 649.803,321.245C649.803,321.245 624.465,315.174 611.072,303.07C611.072,303.07 608.119,316.835 614.804,328.031C614.804,328.031 615.176,328.979 615.984,330.336C618.325,334.31 624.27,342.144 635.428,343.016C635.428,343.016 646.345,344.987 663.369,337.765C663.369,337.765 691.895,327.414 709.304,327.011C709.304,327.011 751.559,327.319 764.999,321.002C764.999,321.002 785.915,311.779 796.363,298.652C806.785,285.565 809.496,274.581 812.856,267.557C812.856,267.557 822.996,246.493 835.34,236.481Z"></path><path fill="currentColor" d="M686.197,195.069C686.197,195.069 707.272,207.113 722.728,213.079C722.728,213.079 762.512,227.224 762.512,253.034C762.512,253.034 764.012,267.218 762.751,272.837C762.751,272.837 762.786,272.772 762.851,272.674C764.45,270.51 782.665,245.166 773.072,222.442C773.072,222.442 765.676,206.021 734.226,191.849C734.226,191.849 699.324,176.852 682.803,163.088C682.803,163.088 655.296,139.005 653.293,118.041C653.293,118.041 653.265,118.044 653.262,118.074C652.827,118.85 643.566,135.746 653.538,158.985C653.538,158.985 660.835,179.496 686.197,195.069Z"></path><path fill="currentColor" d="M652.353,224.106C652.353,224.106 662.937,234.045 674.291,238.757C674.291,238.757 692.541,246.557 708.788,251.035C708.788,251.035 741.144,257.574 746.502,271.081C746.502,271.081 751.627,279.156 750.234,286.891C750.234,286.891 750.379,286.618 750.575,286.176C751.962,283.018 756.92,270.266 752.301,257.042C752.301,257.042 749.96,246.091 722.666,235.736C722.666,235.736 684.535,222.54 671.991,214.305C671.991,214.305 645.868,200.803 637.66,179.533C637.66,179.533 637.355,182.761 637.595,187.636C638.077,197.376 640.715,213.725 652.353,224.106Z"></path><path fill="currentColor" d="M690.846,348.556C698.517,339.464 704.21,335.798 707.496,334.311C708.272,334.036 709.001,333.696 709.809,333.456C710.306,333.355 710.616,333.293 710.616,333.293C710.549,333.254 710.455,333.25 710.387,333.247C696.609,330.92 675.342,346.892 675.342,346.892C663.47,354.63 653.332,357.636 653.332,357.636C640.036,361.137 630.778,355.94 627.759,353.873C627.08,353.403 626.708,353.094 626.708,353.094C629.937,358.214 633.652,361.977 633.652,361.977C646.963,376.804 662.254,372.736 662.254,372.736C672.838,369.746 690.846,348.556 690.846,348.556Z"></path><path fill="currentColor" d="M957.239,217.485C957.233,217.517 957.204,217.521 957.173,217.553C956.525,218.408 955.747,219.325 954.874,220.232C947.416,227.967 932.96,237.369 932.96,237.369C915.351,250.565 891.64,251.34 891.64,251.34C862.2,249.336 851.825,253.438 851.825,253.438C828.491,261.175 813.291,286.376 813.291,286.376C813.806,286.065 814.306,285.73 814.822,285.434C835.275,272.74 850.812,275.453 850.812,275.453C867.772,277.357 879.608,276.811 879.608,276.811C908.976,274.678 927.463,261.42 927.463,261.42C958.187,241.975 957.749,216.778 957.749,216.778C957.59,217.018 957.413,217.246 957.239,217.485Z"></path></g></svg></span> Liberal Democrat </li></ul><h2 id="work"> Selected work </h2><ul><!--[-->`);
			ssrRenderList((0, vue_exports.unref)(site).projects, (project) => {
				_push(`<li><a${(0, server_renderer_exports.ssrRenderAttr)("href", project.url)} target="_blank" rel="noopener">${(0, server_renderer_exports.ssrInterpolate)(project.title)}</a><br><small>${(0, server_renderer_exports.ssrInterpolate)(project.summary)}</small></li>`);
			});
			_push(`<!--]--></ul></main></div>`);
		};
	}
});
// app/pages/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = (0, vue_exports.useSSRContext)();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var pages_default = index_vue_vue_type_script_setup_true_lang_default;

export { pages_default as default };
//# sourceMappingURL=pages-Cp6M_RCo.mjs.map
