"use client";

export default function PrintLink() {
  return (
    <a
      href="#"
      onClick={(e) => {
        e.preventDefault();
        window.print();
      }}
    >
      Print this listing
    </a>
  );
}
