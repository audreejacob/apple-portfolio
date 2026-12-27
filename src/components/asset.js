const files = import.meta.glob('../assets/scene/*.{png,svg}', { eager: true, import: 'default' });
export const asset = (name) => files[`../assets/scene/${name}.png`] || files[`../assets/scene/${name}.svg`];
