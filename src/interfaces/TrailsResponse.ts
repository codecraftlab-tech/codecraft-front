import { Trail } from './Trail';

export interface TrailsResponse {
  content: Trail[];
  pageNumber: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}
