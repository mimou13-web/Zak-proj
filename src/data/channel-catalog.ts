import importedCatalog from "./channels-by-country.json";

export type ChannelCategory = {
	name: string;
	channels: string[];
};

export type ChannelRegion = {
	name: string;
	slug: string;
	channelCount: number;
	categories: ChannelCategory[];
};

const regions: ChannelRegion[] = importedCatalog.regions;

export function getChannelRegions() {
	return regions;
}

export function getChannelRegion(slug: string) {
	return regions.find((region) => region.slug === slug);
}
