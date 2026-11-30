import { Controller, Get, Query } from '@nestjs/common';

@Controller('locations')
export class LocationsController {
  @Get()
  findAll(@Query('category') category?: string, @Query('region') region?: string) {
    // TODO: substituir pelo repositório Drizzle; filtros já previstos no contrato HTTP.
    return {
      data: [],
      filters: { category: category ?? null, region: region ?? null },
      pagination: { nextCursor: null },
    };
  }
}
