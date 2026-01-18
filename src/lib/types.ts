export type Request<T> = {
	data: T;
	type: string;
	target: string;
};

export type Options = {
	popupTabId: number | null;
	allowedURL: string;
	pollingRate: number;
	element: string;
	selector: string;
	clearOnActivate: boolean;
	clearOnInsert: boolean;
	changingEls: boolean;
	changingReaderOpts: boolean;
};
