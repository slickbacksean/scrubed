import { GRAPHQL_URL } from "./config";
import { authStorage } from "./auth";

export interface GraphQLResponse<T> {
  data?: T;
  errors?: Array<{ message: string; extensions?: { code?: string } }>;
}

async function graphqlRequest<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<GraphQLResponse<T>> {
  const token = authStorage.getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Authorization"] = `JWT ${token}`;
  }

  let response: Response;
  try {
    response = await fetch(GRAPHQL_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({ query, variables }),
    });
  } catch (err) {
    if (err instanceof TypeError && err.message.includes("fetch")) {
      throw new Error("Network error. Please check your connection and try again.");
    }
    throw err;
  }

  let json: GraphQLResponse<T>;
  try {
    json = (await response.json()) as GraphQLResponse<T>;
  } catch {
    throw new Error(`Invalid response from server (${response.status})`);
  }

  if (!response.ok) {
    throw new Error(json.errors?.[0]?.message ?? `HTTP ${response.status}`);
  }

  if (json.errors?.length) {
    const first = json.errors[0];
    if (first.extensions?.code === "UNAUTHENTICATED") {
      authStorage.clear();
      throw new Error("Session expired. Please sign in again.");
    }
    throw new Error(first.message ?? "GraphQL error");
  }

  return json;
}

export { graphqlRequest };
