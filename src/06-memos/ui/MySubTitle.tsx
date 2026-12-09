import React from "react";

interface Props {
  subtitle: string;
  callMyApp: () => void;
}

export const MySubTitle = React.memo(({ subtitle, callMyApp }: Props) => {
  console.log("MySubTitle re-render");
  return (
    <>
      <h6 className="text-2xl font-bold">{subtitle}</h6>
      <button
        className="bg-indigo-500 px-2 py-1 rounded-md cursor-pointer"
        onClick={callMyApp}
      >
        Llamar a función subtitulo
      </button>
    </>
  );
});
