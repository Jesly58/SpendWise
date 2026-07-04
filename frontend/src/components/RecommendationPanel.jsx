export default function RecommendationPanel({ summary }) {

  return (

    <div className="card shadow mt-4">

      <div className="card-body">

        <h4 className="mb-3">

          Personalized Recommendations

        </h4>

        {summary.recommendations.map((item, index) => (

          <div
            key={index}
            className="alert alert-info"
          >

            {item}

          </div>

        ))}

      </div>

    </div>

  );

}