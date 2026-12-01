import StyleDictionary from "style-dictionary";

// Remove a duplicated component name from the token's final path segment
StyleDictionary.registerTransform({
    name: "name/remove-duplicate-component",
    type: "name",
    transform: (token) => {
        const path = [...token.path];

        const parent = path[path.length - 2];
        const last = path[path.length - 1];

        if (last.toLowerCase().startsWith(`${parent.toLowerCase()} `)) {
            path[path.length - 1] = last.slice(parent.length).trim();
        }

        return path.join("-").toLowerCase().replace(/\s+/g, "-");
    }
});

export default {
    source: ["src/styles/tokens.json"],
    
    platforms: {
        css: {
            transformGroup: "css",
            transforms: [
                "name/remove-duplicate-component"
            ],
            basePxFontSize: 16,
            buildPath: "src/styles/",
            files: [
                {
                    destination: "tokens.css",
                    format: "css/variables",
                    options: {
                        outputReferences: true
                    }
                }
            ]
        }
    }
};
