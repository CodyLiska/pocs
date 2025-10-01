using APICrudClient.Models;
using Newtonsoft.Json;
using System.Net;
using System.Text;

namespace APICrudClient
{
    public class APIGateway
    {
        private string url = "https://localhost:7264/api/Customer";
        private HttpClient httpClient = new HttpClient();
        public List<Customer> ListCustomers()
        {
            List<Customer> customers = new List<Customer>();
            if(url.Trim().Substring(0, 5).ToLower() == "https")
               ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;

            try
            {
                HttpResponseMessage response = httpClient.GetAsync(url).Result;
                if (response.IsSuccessStatusCode)
                {
                    string result = response.Content.ReadAsStringAsync().Result;
                    var datacol = JsonConvert.DeserializeObject<List<Customer>>(result);
                    if (datacol != null)
                        customers = datacol;
                }
                else
                {
                    string result = response.Content.ReadAsStringAsync().Result;
                    throw new Exception("An error has occurred at the API endpoint, Error info: " + result);
                }
            }
            catch (Exception ex)
            {
                throw new Exception("An error has occurred at the API endpoint, Error info: " + ex.Message);
            }
            finally { }
            
            return customers;
        }

        public Customer CreateCustomer(Customer customer)
        {
            if (url.Trim().Substring(0, 5).ToLower() == "https")
                ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls12;

            string json = JsonConvert.SerializeObject(customer);
            try
            {
                HttpResponseMessage response = httpClient.PostAsync(url, new StringContent(json, Encoding.UTF8, "application/json")).Result;
                if (response.IsSuccessStatusCode)
                {
                    string result = response.Content.ReadAsStringAsync().Result;
                    var data = JsonConvert.DeserializeObject<Customer>(result);
                    if (data != null)
                        customer = data;
                }
                else
                {
                    string result = response.Content.ReadAsStringAsync().Result;
                    throw new Exception("An error has occurred at the API endpoint, Error info: " + result);
                }
            }
            catch(Exception ex)
            {
                throw new Exception("An error has occurred at the API endpoint, Error info: " + ex.Message);
            }
            finally { }
            return customer;
        }
    }
}
