import { Await, Link } from 'react-router';
import { Suspense } from 'react';
import { Image } from '@shopify/hydrogen';

export function MedicalCollections({
    collections,
}: {
    collections: Promise<any | null>;
}) {
    return (
        <section className="medical-collections">

            <Suspense fallback={<div>Loading collections...</div>}>
                <Await resolve={collections}>
                    {(response) => {
                        if (!response) return null;

                        const list = [
                            response.oils,
                            response.capsules,
                            response.formulas,
                        ].filter(Boolean);

                        return (
                           <section className="py-12 bg-white text-center">
  {/* Heading + Subheading */}
  <div className="max-w-3xl mx-auto mb-10 px-4">
    <h2 className="text-3xl font-semibold text-gray-900">
      Our Medical <span className="text-blue-600">Extracts</span>
    </h2>
    <p className="text-gray-600 mt-2">
      Available in a range of CBD:THC ratios and dosage formats.
    </p>
  </div>

  {/* Collections Grid */}
 <div className="md:max-w-screen-xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
  {list.map((collection) => (
    <Link
      key={collection.id}
      to={`/collections/${collection.handle}`}
      className="relative group"
    >
      {collection.image && (
        <div className="relative w-full rounded-lg shadow-lg overflow-hidden">
          {/* Container with fixed aspect ratio approx 396x408 */}
          <div className="w-full" style={{ aspectRatio: '396 / 408' }}>
            <Image
              data={collection.image}
              alt={collection.image.altText ?? collection.title}
              sizes="(min-width: 45em) 33vw, 100vw"
              className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
            />
            {/* Green faded overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-green-600/60 to-transparent pointer-events-none"></div>
            {/* Title inside image */}
            <h3 className="absolute bottom-4 left-0 right-0 text-center text-white text-xl font-semibold drop-shadow-lg pointer-events-none">
              {collection.title}
            </h3>
          </div>
        </div>
      )}
    </Link>
  ))}
</div>


  {/* Shop Now Button */}
  <div className="mt-10">
    <Link
      to="/collections"
      className="inline-block bg-green-600 text-white px-6 py-3 rounded-md text-lg font-semibold hover:bg-green-700 transition"
    >
      Shop Now
    </Link>
  </div>
</section>




                        );
                    }}
                </Await>
            </Suspense>

        </section>
    );
}
