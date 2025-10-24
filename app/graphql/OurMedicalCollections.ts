export const OUR_MEDICAL_COLLECTIONS_QUERY = `#graphql
 query OurMedicalCollections {
  oils: collection(handle: "oils-tinctures") {
    id
    title
    handle
    image {
      url
      altText
      width
      height
    }
  }
  capsules: collection(handle: "capsules-softgels") {
    id
    title
    handle
    image {
      url
      altText
      width
      height
    }
  }
  formulas: collection(handle: "specialised-formulas") {
    id
    title
    handle
    image {
      url
      altText
      width
      height
    }
  }
}
`;
