import { MOCK_PRODUCTS, Product } from "./mockData";

const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || "";
const storefrontAccessToken = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || "";

async function shopifyFetch<T>({ query, variables }: { query: string; variables?: any }): Promise<{ status: number; body: T } | never> {
  try {
    const result = await fetch(`https://${domain}/api/2024-01/graphql.json`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": storefrontAccessToken,
      },
      body: JSON.stringify({
        ...(query && { query }),
        ...(variables && { variables }),
      }),
      cache: "no-store", // disable caching for live dev
    });

    const body = await result.json();

    if (body.errors) {
      console.error(body.errors);
      throw body.errors[0];
    }

    return {
      status: result.status,
      body,
    };
  } catch (e) {
    console.error("Error fetching from Shopify:", e);
    throw {
      status: 500,
      error: "Error receiving data",
    };
  }
}

// GraphQL Queries
const getProductsQuery = `
  query getProducts($first: Int!) {
    products(first: $first) {
      edges {
        node {
          id
          handle
          title
          description
          collections(first: 10) {
            edges {
              node {
                handle
              }
            }
          }
          variants(first: 1) {
            edges {
              node {
                id
                price {
                  amount
                }
              }
            }
          }
          images(first: 10) {
            edges {
              node {
                url
              }
            }
          }
          options(first: 10) {
            name
            values
          }
        }
      }
    }
  }
`;

export async function getProducts(): Promise<any[]> {
  try {
    const { body } = await shopifyFetch<any>({
      query: getProductsQuery,
      variables: { first: 10 },
    });

    const shopifyProducts = body?.data?.products?.edges || [];

    return shopifyProducts.map(({ node }: any, index: number) => {
      const price = node.variants.edges[0]?.node?.price?.amount || "0";
      const imageUrl = node.images.edges[0]?.node?.url || "/placeholder-tote-1.jpg";
      const galleryUrls = node.images.edges.map((edge: any) => edge.node.url);

      const variantId = node.variants.edges[0]?.node?.id || "";
      const collectionHandles = node.collections?.edges.map((edge: any) => edge.node.handle) || [];
      const primaryCollection = collectionHandles.length > 0 ? collectionHandles[0] : "90s-desi-nostalgia";

      let customStory = {
        inspiration: node.description || "A modern artifact preserving Indian cultural memory.",
        designProcess: "Sourced, restored, and modernized.",
        culturalContext: "Designed to elevate the nostalgia of an entire generation.",
        designerNotes: "This piece is a testament to the resilience of our visual history."
      };

      if (node.title.toUpperCase().includes("TOTE")) {
        customStory = {
          inspiration: node.description || "The humble canvas tote has always been the unsung hero of daily transit. We looked at vintage market bags from the 90s—sturdy, reliable, and fundamentally utilitarian.",
          designProcess: "We stripped away the unnecessary hardware. No zippers, no complex compartments. Just a pure, unadulterated canvas plane crafted for exceptional load-bearing strength.",
          culturalContext: "In an era of over-engineered accessories, the open-top tote represents a return to straightforward functionality. It is the ultimate artifact of the modern commuter.",
          designerNotes: "The beauty of a non-zippered tote lies in its immediate accessibility. You drop things in, you pull things out. Over time, the raw canvas will soften and develop a beautiful patina unique to your journey."
        };
      }

      const sizeOption = node.options?.find((opt: any) => opt.name.toLowerCase() === "size");
      const realSize = sizeOption && sizeOption.values.length > 0 ? sizeOption.values[0] : "Standard Utility Size";

      return {
        id: node.id,
        variantId: variantId,
        handle: node.handle,
        title: node.title,
        price: parseInt(price, 10),
        featuredImage: imageUrl,
        gallery: galleryUrls.length > 0 ? galleryUrls : [imageUrl],
        collection: primaryCollection,
        collectionHandles: collectionHandles,
        productNumber: `Archive Object No. 00${index + 1}`,
        materials: "Heavyweight Cotton Canvas",
        size: realSize,
        careInstructions: "Spot clean only. Do not machine wash to preserve canvas texture.",
        shippingInformation: "Ships via Qikink standard fulfillment.",
        story: customStory
      } as unknown as Product;
    });
  } catch (error) {
    console.error("Failed to fetch products from Shopify:", error);
    // Fallback to mock data if Shopify connection fails so the site doesn't crash during dev
    return MOCK_PRODUCTS;
  }
}

const getCollectionsQuery = `
  query getCollections($first: Int!) {
    collections(first: $first) {
      edges {
        node {
          id
          handle
          title
          image {
            url
          }
        }
      }
    }
  }
`;

export async function getCollections() {
  try {
    const { body } = await shopifyFetch<any>({
      query: getCollectionsQuery,
      variables: { first: 10 },
    });

    const shopifyCollections = body?.data?.collections?.edges || [];
    return shopifyCollections.map(({ node }: any) => ({
      id: node.id,
      handle: node.handle,
      title: node.title,
      image: node.image?.url || "/placeholder-collection.jpg",
    }));
  } catch (error) {
    console.error("Failed to fetch collections from Shopify:", error);
    return [];
  }
}

export async function getProductByHandle(handle: string): Promise<Product | undefined> {
  const products = await getProducts();
  return products.find((p) => p.handle === handle);
}

const createCartMutation = `
  mutation createCart($lineItems: [CartLineInput!]) {
    cartCreate(input: { lines: $lineItems }) {
      cart {
        id
        checkoutUrl
        lines(first: 100) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  product {
                    title
                    handle
                  }
                  price {
                    amount
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;

export async function createCart(variantId: string) {
  try {
    const { body } = await shopifyFetch<any>({
      query: createCartMutation,
      variables: { lineItems: [{ merchandiseId: variantId, quantity: 1 }] },
    });
    return body?.data?.cartCreate?.cart;
  } catch (error) {
    console.error("Cart creation failed:", error);
    return null;
  }
}

export async function addToCart(cartId: string, lines: any[]) {
  return createCart(lines[0].merchandiseId); // For simplicity, we just create a new cart each time in this basic version
}

export async function removeFromCart(cartId: string, lineIds: string[]) {
  return null;
}

export async function updateCart(cartId: string, lines: any[]) {
  return null;
}

export async function getCheckoutUrl(cartId: string) {
  return `https://${domain}/checkout/${cartId}`; // Not used directly, the API returns checkoutUrl
}

export async function customerLogin(email: string, pass: string) {
  console.log(`Mock login for ${email}`);
  return { token: "mock-token" };
}

export async function customerRegister(email: string, pass: string) {
  console.log(`Mock register for ${email}`);
  return { success: true };
}

export async function getCustomerOrders(token: string) {
  return [];
}
