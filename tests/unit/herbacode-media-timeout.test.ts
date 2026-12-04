import {afterEach, describe, expect, it, vi} from "vitest";

const mocks = vi.hoisted(() => ({client:vi.fn(),media:vi.fn()}));
vi.mock("@/lib/supabase/server", () => ({createSupabaseServerClient:mocks.client}));
vi.mock("@/lib/data/media", () => ({getPrimaryPlantMediaMap:mocks.media}));
vi.mock("@/lib/data/streets", () => ({getRestoredStreetNamesByHerbaCodeZoneSlug:vi.fn(async () => [])}));
import {getHerbaCodePlantCatalog} from "@/lib/data/herbacode";

afterEach(() => {vi.useRealTimers();vi.resetAllMocks();});
describe("HerbaCode dengan metadata gambar yang terlambat", () => {
  it("tidak mengganti profil published dengan fallback sebelum dua request sehat selesai", async () => {
    vi.useFakeTimers();
    const row = {
      id:"E2E-entry",plant_id:"E2E-plant",local_name:"Tanaman E2E",scientific_name:null,
      active_compounds:[],benefits:["Informasi E2E"],cultivation_techniques:[],entry_order:1,
      preparation_methods:[],source_document_name:"Dokumen E2E",used_parts:[],warnings:[],
      health_zones:{id:"E2E-zone",slug:"e2e-zone",short_description:"Edukasi umum",display_order:1,zone_code:"E2E-01",zone_name:"Zona E2E"},
      plants:{id:"E2E-plant",slug:"e2e-plant",local_name:"Tanaman E2E",scientific_name:null,other_names:[],image_path:null,short_description:"Edukasi umum",description:"Edukasi umum"},
    };
    const chain = {select:vi.fn(),eq:vi.fn(),order:vi.fn()};
    chain.select.mockReturnValue(chain);chain.eq.mockReturnValue(chain);
    chain.order.mockReturnValueOnce(chain).mockImplementationOnce(() => new Promise(resolve => setTimeout(() => resolve({data:[row],error:null}),2500)));
    mocks.client.mockResolvedValue({from:vi.fn(() => chain)});
    mocks.media.mockImplementation(() => new Promise(resolve => setTimeout(() => resolve(new Map([["E2E-plant",{publicUrl:"/images/E2E-approved.webp",attributionText:"Kreator E2E",licenseCode:"CC BY-SA 4.0"}]])),2800)));
    const result = getHerbaCodePlantCatalog();
    await vi.advanceTimersByTimeAsync(5500);
    const profiles = await result;
    expect(profiles).toHaveLength(1);
    expect(profiles[0].slug).toBe("e2e-plant");
    expect(profiles[0].image).toBe("/images/E2E-approved.webp");
    expect(profiles[0].imageMedia?.attributionText).toBe("Kreator E2E");
  });
});
