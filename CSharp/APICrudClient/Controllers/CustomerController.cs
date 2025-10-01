using APICrudClient.Models;
using Microsoft.AspNetCore.Mvc;

namespace APICrudClient.Controllers
{
    public class CustomerController : Controller
    {
        private readonly APIGateway apiGateway;

        public CustomerController(APIGateway ApiGateway)
        {
            this.apiGateway = ApiGateway;
        }

        public IActionResult Index()
        {
            List<Customer> customers = new List<Customer>();
            //Api get will come
            return View(customers);
        }

        [HttpGet]
        public IActionResult Create()
        {
            Customer customer = new Customer();
            return View(customer);
        }

        [HttpPost]
        public IActionResult Create(Customer customer)
        {
            apiGateway.CreateCustomer(customer);
            //do the API Create Action and send the control to Index Action
            return RedirectToAction("index");
        }

        public IActionResult Details(int Id)
        {
            Customer customer = new Customer();
            //fetch the customer from the API and show the customer details in the Details view
            return View(customer);
        }

        [HttpPost]
        public IActionResult Edit(Customer customer)
        {
            //do the API Edit action and send the control to Index Action
            return RedirectToAction("index");
        }

        [HttpGet]
        public IActionResult Delete(int id)
        {
            Customer customer = new Customer();
            //fetch the customer form the API and show the customer details in the Delete view
            return View(customer);
        }

        [HttpPost]
        public IActionResult Delete(Customer customer)
        {
            //do the API Delete ACtion and send the control to Index action
            return RedirectToAction("index");
        }
    }
}
