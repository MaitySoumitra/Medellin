export const CANNABIS_QUERY = `#graphql
query {
  metaobjects(type: "cannabis", first: 50) {
    edges {
      node {
        id
        handle
        fields {
          key
          value
          type
          reference {
            ... on MediaImage {
              image {
                url
                altText
                width
                height
              }
            }
          }
        }
      }
    }
  }
}
`;
