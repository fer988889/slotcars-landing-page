export interface GoogleReview {
  author: string;
  url?: string;
  rating: number;
  text: string;
  when: string;
  publishedAt: number;
}

export interface GoogleReviewsData {
  placeId: string;
  rating: number;
  total: number;
  mapsUrl: string;
  reviews: GoogleReview[];
}

export interface ReviewsCacheFile {
  fetchedAt: number;
  data: GoogleReviewsData;
}

export interface PlacesApiReview {
  rating?: number;
  text?: { text?: string };
  originalText?: { text?: string };
  publishTime?: string;
  googleMapsUri?: string;
  relativePublishTimeDescription?: string;
  authorAttribution?: { displayName?: string; uri?: string };
}

export interface PlacesApiPlace {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: PlacesApiReview[];
}

export interface PlacesApiSearchResponse {
  places?: { id: string }[];
}
