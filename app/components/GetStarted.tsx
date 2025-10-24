import { Suspense } from 'react';
import { Await } from 'react-router';
import type { Metaobject, MetaobjectField } from '@shopify/hydrogen-react/storefront-api-types';
import { UploadPrescriptionButton } from './Header'
type GetStartedProps = {
    collections: Promise<{ metaobjects: { edges: { node: Metaobject & { fields: MetaobjectField[] } }[] } } | null>;
};

export function GetStarted({ collections }: GetStartedProps) {
    return (
        <section className="bg-gray-50 py-12 max-w-8xl mx-auto px-4">
            <h2 className="text-center text-2xl md:text-3xl font-semibold mb-8">
                How to Get <span className="italic text-blue-600 text-blue-600">Started</span>
            </h2>

            <Suspense fallback={<div>Loading...</div>}>
                <Await resolve={collections}>
                    {(data) => {
                        // Unwrap metaobjects safely
                        const edges = data?.metaobjects?.edges ?? [];
                        if (!edges.length) return <p>No data found</p>;

                        return (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto px-4">
                                {edges.slice(0, 3).map((edge: any, idx: number) => {
                                    const node = edge.node;
                                    const title = node.fields?.find((f: any) => f.key === 'heading')?.value;
                                    const desc = node.fields?.find((f: any) => f.key === 'sub_heading')?.value;
                                    const image = node.fields?.find((f: any) => f.key === 'image')?.reference?.image?.url;

                                    return (

                                        <div
  key={node.id}
  className="flex flex-col items-center text-center p-4"
  style={{  width: '100%' }} // fix card height
>
  <div className="relative w-full max-w-xs">
    {/* Big number behind content */}
    <span
      className="absolute top-[-16%] left-[-16%] z-5 text-[10rem] md:text-[14rem] font-bold text-blue-400 select-none opacity-20 pointer-events-none"
      style={{ transform: 'translate(-20%, -20%)' }}
    >
      {idx + 1}
    </span>

    {/* Image */}
    {image ? (
      <img
        src={image}
        alt={title}
        className="relative w-full rounded-0 object-cover z-1000 h-[200px] md:h-[250px]"
        
      />
    ) : (
      <div className="w-full rounded-lg bg-gray-300 h-48"></div>
    )}
  </div>

  {/* Title */}
  {title && <h3 className="font-semibold italic mb-1 text-lg md:text-xl mt-4">{title}</h3>}

  {/* Description */}
  {desc && <p className="text-gray-600 text-sm">{desc}</p>}
</div>




                                    );
                                })}
                                <div className="col-span-full flex justify-center mt-8">
                                    <UploadPrescriptionButton />
                                </div>
                            </div>



                        );
                    }}
                </Await>
            </Suspense>
        </section>
    );
}

