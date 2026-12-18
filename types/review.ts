export type Review = {
  user_pk: string;
  user_name: string;
  rating: number;
  review: string;
  created_at: string;
};

export type ReviewDeleteState = {
  error: string;
};
