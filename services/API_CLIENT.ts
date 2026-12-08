// export async function fetchClient<T>(
//   endpoint: string,
//   params?: Record<string, string | number>
// ): Promise<T> {
//   const url = new URL(endpoint, window.location.origin);

//   if (params) {
//     Object.entries(params).forEach(([key, value]) => {
//       url.searchParams.append(key, String(value));
//     });
//   }

//   const res = await fetch(url.toString());
  
//   if (!res.ok) {
//     throw new Error(`Failed to fetch from ${endpoint}`);
//   }

//   return res.json();
// }