import { Image } from '@shopify/hydrogen';
import type { Metaobject, MediaImage } from '@shopify/hydrogen-react/storefront-api-types';
import { UploadPrescriptionButton } from './Header'
interface BannerProps {
    metaobject: Metaobject | null;
}

export function Banner({ metaobject }: BannerProps) {
    if (!metaobject) return null;

    const fields = metaobject.fields ?? [];
    const heading = fields.find((f) => f.key === 'heading')?.value;
    const subheading = fields.find((f) => f.key === 'sub_heading')?.value;
    const imageField = fields.find((f) => f.key === 'image');
    const image =
        imageField?.reference && 'image' in imageField.reference
            ? (imageField.reference as MediaImage).image
            : null;

    return (
        <div className="relative text-center bg-gray-50">
            {image?.url && (
                <Image
                    src={image.url}
                    alt={image.altText || ''}
                    width={image.width ?? undefined}
                    height={image.height ?? undefined}
                    className="mx-auto mb-4"
                />
            )}
            <div className="absolute inset-0 flex flex-col justify-center  w-[55%] px-25 text-left">
                {heading && <h1 className="  text-[68px] text-white font-bold mb-2 text-left  leading-[80px]">{heading}</h1>}
                {subheading && <p className=" text-[22px] text-white   leading-[30px] ">{subheading}</p>}
                <div className="mt-4 flex gap-3 items-start justify-start">
                    <UploadPrescriptionButton />
                    <button className="bg-none text-[#ffffff] border-[2px] border-[#ffffff] px-[18px] py-[13px] rounded-md  font-bold cursor-pointer">
                        Explore Products
                    </button>
                </div>

            </div>

        </div>
    );
}
