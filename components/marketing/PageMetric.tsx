type PageMetricProps = {
  value: string;
  label: string;
};

export default function PageMetric({ value, label }: PageMetricProps) {
  return (
    <div className="border-l border-orange-500/50 pl-5">
      <p className="metric-type text-3xl font-bold text-white sm:text-4xl">
        {value}
      </p>
      <p className="mt-2 text-sm leading-6 text-text-secondary">{label}</p>
    </div>
  );
}
