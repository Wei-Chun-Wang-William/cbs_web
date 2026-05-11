export interface GetConcertDto {
  title: string | null;
  cityId: string | null;
  categoryId: string | null;
  statusId: string | null;
  performerId: string | null;
  venueId: string | null;
  startDate: string | undefined;
  endDate: string | undefined;
}
