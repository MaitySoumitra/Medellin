import { Image } from '@shopify/hydrogen';
import type { Metaobject, MediaImage } from '@shopify/hydrogen-react/storefront-api-types';
import { Suspense } from 'react';
import { Await, Link } from 'react-router';

interface CannabisCollectionsProps {
  collections: Promise<{ metaobjects: { edges: { node: Metaobject }[] } } | null>;
}

export function Cannabis({ collections }: CannabisCollectionsProps) {
  return (
    <div className="cannabis-collections py-8">
      <h2 className="text-3xl font-bold mb-6">Cannabis Collections</h2>

      <Suspense fallback={<div>Loading...</div>}>
        <Await resolve={collections}>
          {(response) => {
            if (!response || !response.metaobjects.edges.length) return <p>No collections found.</p>;

            return (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {response.metaobjects.edges.map(({ node }) => {
                  // Extract fields
                  const name = node.fields?.find((f) => f.key === 'name')?.value ?? 'Untitled';
                  const date = node.fields?.find((f) => f.key === 'date')?.value ?? '';
                  const imageField = node.fields?.find((f) => f.key === 'image');
                  const image =
                    imageField?.reference && 'image' in imageField.reference
                      ? (imageField.reference as MediaImage).image
                      : null;

                  return (
                    <Link
                      key={node.id}
                      to={`/collections/${node.handle}`}
                      className="relative rounded-lg overflow-hidden shadow-lg group"
                    >
                      {image?.url ? (
                        <Image
                          src={image.url}
                          alt={image.altText ?? ''}
                          width={image.width ?? undefined}
                          height={image.height ?? undefined}
                          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-64 bg-gray-200"></div>
                      )}

                      <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white p-4">
                        <h3 className="text-lg font-bold">{name}</h3>
                        {date && <p className="text-sm">{date}</p>}
                      </div>
                    </Link>
                  );
                })}
              </div>
            );
          }}
        </Await>
      </Suspense>
    </div>
  );
}
