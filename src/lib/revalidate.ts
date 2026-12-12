// Check whether the cached resource is still valid
export async function isStillFresh(
    //Generate an HTML string using server-side rendering 
  url: string,
  etag: string,
  fetchFn: typeof fetch = fetch //Function use to make HTTP request. By default, it uses the browser's fetch function
): Promise<boolean> {

  const response = await fetchFn(url, {
    headers: {
      "If-None-Match": etag //If-None-Match is a header it tells the server "I already have this version. Tell me whether it is still current"
    }
  });

  return response.status === 304; //True if the server responds with 304 and false otherwise.

}