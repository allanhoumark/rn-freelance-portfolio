type Props = {
  quote: string;
  name: string;
  role: string;
};

export function TestimonialCard({ quote, name, role }: Props) {
  return (
    <figure className="card p-6">
      <blockquote className="text-gray-800">“{quote}”</blockquote>
      <figcaption className="mt-4 text-sm text-gray-600">
        — {name}, {role}
      </figcaption>
    </figure>
  );
}
