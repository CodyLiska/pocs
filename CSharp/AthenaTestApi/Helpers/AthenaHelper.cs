using Amazon.Athena;
using Amazon.Athena.Model;


namespace AthenaTestApi.Helpers
{
    public class AthenaHelper
    {
        private readonly IAmazonAthena _athenaClient;
    
        public AthenaHelper()
        {
            _athenaClient = new AmazonAthenaClient();
        }
    
        public async Task<int> RunQuery(string query)
        {
            var startQueryExecutionRequest = new StartQueryExecutionRequest
            {
                QueryString = query,
                ResultConfiguration = new ResultConfiguration
                {
                    OutputLocation = "s3://your-athena-output-bucket/"
                }
            };
    
            var startQueryResponse = await _athenaClient.StartQueryExecutionAsync(startQueryExecutionRequest);
            var queryExecutionId = startQueryResponse.QueryExecutionId;
    
            // Wait for the query to complete (you might want to add a timeout here)
            await WaitForQueryToComplete(queryExecutionId);
    
            // Fetch query results
            var getQueryResultsRequest = new GetQueryResultsRequest
            {
                QueryExecutionId = queryExecutionId
            };
            var getQueryResultsResponse = await _athenaClient.GetQueryResultsAsync(getQueryResultsRequest);
    
            // Return the row count from the query result
            return getQueryResultsResponse.ResultSet.Rows.Count;
        }
    
        private async Task WaitForQueryToComplete(string queryExecutionId)
        {
            GetQueryExecutionResponse queryStatus;
            do
            {
                queryStatus = await _athenaClient.GetQueryExecutionAsync(new GetQueryExecutionRequest
                {
                    QueryExecutionId = queryExecutionId
                });
    
                if (queryStatus.QueryExecution.Status.State == QueryExecutionState.FAILED)
                {
                    throw new Exception("Athena query failed to execute.");
                }
    
                await Task.Delay(1000); // Wait 1 second between checks
            }
            while (queryStatus.QueryExecution.Status.State == QueryExecutionState.RUNNING);
        }
    }
}
