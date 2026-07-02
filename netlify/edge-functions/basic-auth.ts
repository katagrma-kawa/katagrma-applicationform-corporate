  export default async (request: Request, context: any) => {
    const username = Netlify.env.get("BASIC_AUTH_USER");
    const password = Netlify.env.get("BASIC_AUTH_PASSWORD");

    const auth = request.headers.get("authorization") || "";
    const expected = "Basic " + btoa(`${username}:${password}`);

    if (auth !== expected) {
      return new Response("Authentication required", {
        status: 401,
        headers: {
          "WWW-Authenticate": 'Basic realm="Protected"',
        },
      });
    }

    return context.next();
  };

  export const config = {
    path: "/*",
  };