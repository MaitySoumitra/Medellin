export const GET_STARTED_COLLECTIONS_QUERY = `#graphql
query {
  metaobjects(type: "get_started", first: 50) {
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
