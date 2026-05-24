interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddFieldModal({ isOpen, onClose }: Props) {

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40">

      <div
        className="bg-white"
        style={{
          width: 400,
          padding: 20,
          borderRadius: 20
        }}
      >

        <input
          placeholder="عنوان فیلد"
          className="border p-2 w-full"
        />

        <button
          onClick={onClose}
          className="mt-4 bg-[#0099CC] text-white"
        >
          ذخیره
        </button>

      </div>

    </div>
  );
}
