export const API = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000").replace(/\/$/, "");

export type FieldDef = {
  name: string;
  label: string;
  type: "text" | "textarea" | "number" | "date" | "boolean" | "select";
  required?: boolean;
  options?: string[];
};

export type ProductType = {
  id: number;
  slug: string;
  name: string;
  category: "academic" | "technical";
  description: string;
  schema_json: { fields: FieldDef[] };
};

export class ApiRequestError extends Error {
  constructor(message: string, public readonly status?: number) {
    super(message);
    this.name = "ApiRequestError";
  }
}

function isProductType(value: unknown): value is ProductType {
  if (!value || typeof value !== "object") return false;
  const item = value as Partial<ProductType>;
  return typeof item.id === "number"
    && typeof item.slug === "string"
    && typeof item.name === "string"
    && (item.category === "academic" || item.category === "technical")
    && typeof item.description === "string"
    && !!item.schema_json
    && typeof item.schema_json === "object"
    && Array.isArray(item.schema_json.fields);
}

export async function getProductTypes(): Promise<ProductType[]> {
  let response: Response;
  try {
    response = await fetch(`${API}/api/product-types`, {
      cache: "no-store",
      signal: AbortSignal.timeout(12000),
      headers: { Accept: "application/json" },
    });
  } catch (error) {
    const detail = error instanceof Error && error.name === "TimeoutError"
      ? "زمان پاسخ‌گویی سرویس به پایان رسید."
      : "ارتباط با سرویس برقرار نشد.";
    throw new ApiRequestError(detail);
  }

  if (!response.ok) {
    throw new ApiRequestError(`سرویس با خطای ${response.status} پاسخ داد.`, response.status);
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new ApiRequestError("پاسخ سرویس معتبر نیست.");
  }

  if (!Array.isArray(payload) || !payload.every(isProductType)) {
    throw new ApiRequestError("ساختار اطلاعات خدمات با قالب مورد انتظار سازگار نیست.");
  }
  return payload;
}

export async function getProductType(slug: string): Promise<ProductType | null> {
  try {
    const r = await fetch(`${API}/api/product-types/${encodeURIComponent(slug)}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(9000),
      headers: { Accept: "application/json" },
    });
    if (r.status === 404) return null;
    if (!r.ok) throw new ApiRequestError(`سرویس با خطای ${r.status} پاسخ داد.`, r.status);
    const payload: unknown = await r.json();
    if (!isProductType(payload)) throw new ApiRequestError("ساختار اطلاعات خدمت معتبر نیست.");
    return payload;
  } catch (error) {
    if (error instanceof ApiRequestError) throw error;
    throw new ApiRequestError("ارتباط با سرویس برقرار نشد.");
  }
}
