module.exports = {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	darkMode: "class",
	theme: {
		extend: {
			colors: {
				primary: "#000000",
				"on-primary": "#E2E3E0",
				"primary-container": "#1A1C1B",
				"on-primary-container": "#E2E3E0",
				secondary: "#B8F36B",
				"on-secondary": "#13200C",
				"secondary-container": "#91D83E",
				"on-secondary-container": "#13200C",
				tertiary: "#8C2635",
				"on-tertiary": "#FEE2E2",
				error: "#FFB4AB",
				"on-error": "#690005",
				background: "#121413",
				"on-background": "#E2E3E0",
				surface: "#121413",
				"surface-dim": "#121413",
				"surface-bright": "#383A38",
				"surface-container-lowest": "#0D0F0E",
				"surface-container-low": "#1A1C1B",
				"surface-container": "#1E201F",
				"surface-container-high": "#282A29",
				"surface-container-highest": "#333534",
				"on-surface": "#E2E3E0",
				"surface-variant": "#424936",
				"on-surface-variant": "#C1CAB0",
				outline: "#8B947D",
				"outline-variant": "#424936",
				"inverse-surface": "#E2E3E0",
				"inverse-on-surface": "#2F3130",
			},
			borderRadius: {
				sm: "4px",
				DEFAULT: "6px",
				md: "8px",
				lg: "12px",
				full: "9999px",
			},
			spacing: {
				"gutter-xs": "4px",
				"gutter-sm": "8px",
				"gutter-md": "16px",
				"gutter-lg": "24px",
				"gutter-xl": "32px",
				section: "64px",
				"page-margin": "24px",
			},
			fontFamily: {
				display: ['"Red Hat Text"', "sans-serif"],
				headline: ['"Red Hat Text"', "sans-serif"],
				title: ['"Instrument Sans"', "sans-serif"],
				body: ['"Instrument Sans"', "sans-serif"],
				label: ['"Instrument Sans"', "sans-serif"],
				mono: ['"Red Hat Mono"', "monospace"],
			},
			fontSize: {
				"display-lg": [
					"52px",
					{
						lineHeight: "58px",
						letterSpacing: "-1px",
						fontWeight: "700",
					},
				],
				"display-lg-mobile": [
					"32px",
					{
						lineHeight: "38px",
						letterSpacing: "-0.5px",
						fontWeight: "700",
					},
				],
				"headline-lg": [
					"36px",
					{
						lineHeight: "42px",
						letterSpacing: "-0.5px",
						fontWeight: "700",
					},
				],
				"headline-lg-mobile": [
					"28px",
					{
						lineHeight: "34px",
						letterSpacing: "-0.25px",
						fontWeight: "700",
					},
				],
				"headline-md": [
					"24px",
					{
						lineHeight: "30px",
						letterSpacing: "-0.25px",
						fontWeight: "600",
					},
				],
				"headline-sm": [
					"20px",
					{ lineHeight: "26px", letterSpacing: "0px", fontWeight: "600" },
				],
				"title-lg": [
					"18px",
					{ lineHeight: "24px", letterSpacing: "0px", fontWeight: "600" },
				],
				"title-md": [
					"16px",
					{ lineHeight: "22px", letterSpacing: "0px", fontWeight: "600" },
				],
				"body-lg": [
					"16px",
					{ lineHeight: "26px", letterSpacing: "0px", fontWeight: "400" },
				],
				"body-md": [
					"14px",
					{ lineHeight: "22px", letterSpacing: "0px", fontWeight: "400" },
				],
				"body-sm": [
					"13px",
					{ lineHeight: "18px", letterSpacing: "0px", fontWeight: "400" },
				],
				"label-lg": [
					"14px",
					{
						lineHeight: "18px",
						letterSpacing: "0.1px",
						fontWeight: "600",
					},
				],
				"label-md": [
					"12px",
					{
						lineHeight: "16px",
						letterSpacing: "0.25px",
						fontWeight: "600",
					},
				],
				"label-sm": [
					"11px",
					{
						lineHeight: "14px",
						letterSpacing: "0.4px",
						fontWeight: "500",
					},
				],
				"mono-md": [
					"14px",
					{ lineHeight: "20px", letterSpacing: "0px", fontWeight: "500" },
				],
				"mono-sm": [
					"12px",
					{
						lineHeight: "16px",
						letterSpacing: "0.2px",
						fontWeight: "500",
					},
				],
			},
			transitionDuration: {
				"state-change": "150ms",
				"surface-enter": "400ms",
				"card-lift": "200ms",
				"progress-fill": "700ms",
				"tab-switch": "250ms",
			},
			transitionDelay: {
				"state-change": "0ms",
				"surface-enter": "0ms",
				"card-lift": "0ms",
				"progress-fill": "100ms",
				"tab-switch": "0ms",
			},
			transitionTimingFunction: {
				"state-change": "cubic-bezier(0.2, 0, 0, 1)",
				"surface-enter": "cubic-bezier(0.16, 1, 0.3, 1)",
				"card-lift": "cubic-bezier(0.2, 0, 0, 1)",
				"progress-fill": "cubic-bezier(0.16, 1, 0.3, 1)",
				"tab-switch": "cubic-bezier(0.2, 0, 0, 1)",
			},
		},
	},
	plugins: [
		require("@tailwindcss/forms"),
		require("@tailwindcss/container-queries"),
	],
};
