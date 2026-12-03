export interface Project {
	title: string
	url: string
	summary: string
}

export const site = {
	name: 'Zennix',
	github: 'z3nnix',
	telegram: 'z3nn1x',
	email: 'zennix@tuta.io',
	projects: [
		{
			title: 'Cinder',
			url: 'https://github.com/z3nnix/cinder',
			summary: 'A small C-like language with an LLVM backend, written in Ruby and heading towards self-hosting.'
		},
		{
			title: 'NovariaOS',
			url: 'https://github.com/novariaos/novariaos-src',
			summary: 'An experimental OS built from scratch where is everything runs in RV64EMU virtual machine.'
		},
		{
			title: 'Nodebench',
			url: 'https://github.com/z3nnix/nodebench',
			summary: 'A PS1-style game engine in C: 320x240 rendering, Wren scripts, Nodes, and an in-engine editor.'
		},
		{
			title: 'Rosewood',
			url: 'https://github.com/z3nnix/rosewood',
			summary: 'A Wayland desktop that gets matching configs for some apps from a single palette.'
		},
		{
			title: 'rbake',
			url: 'https://github.com/z3nnix/rbake',
			summary: 'A packer that turns a Ruby program and its interpreter into one self-contained executable.'
		}
	] as Project[]
}
