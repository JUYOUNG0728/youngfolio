type TagProps = {
  tag: string;
};

export default function Tag({ tag }: TagProps) {
  return (
    <span className="body2 w-fit font-medium text-primary/75"># {tag}</span>
  );
}
