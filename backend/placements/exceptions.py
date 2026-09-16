from rest_framework.views import exception_handler
from rest_framework.response import Response
from rest_framework import status

def custom_exception_handler(exc, context):
    """
    Standardized DRF Exception Handler returning:
    {
        "status": "error",
        "message": "Human readable summary",
        "errors": { "field_name": ["error detail"] }
    }
    """
    response = exception_handler(exc, context)

    if response is not None:
        error_payload = {
            "status": "error",
            "message": "An error occurred while processing your request.",
            "errors": {}
        }

        if isinstance(response.data, dict):
            if "detail" in response.data:
                error_payload["message"] = str(response.data["detail"])
                error_payload["errors"] = {"non_field_errors": [str(response.data["detail"])]}
            else:
                error_payload["message"] = "Validation failed. Please check the submitted fields."
                formatted_errors = {}
                for key, val in response.data.items():
                    if isinstance(val, list):
                        formatted_errors[key] = [str(item) for item in val]
                    else:
                        formatted_errors[key] = [str(val)]
                error_payload["errors"] = formatted_errors
        elif isinstance(response.data, list):
            error_payload["message"] = "Validation failed."
            error_payload["errors"] = {"non_field_errors": [str(x) for x in response.data]}
        else:
            error_payload["message"] = str(response.data)

        response.data = error_payload
        return response

    return response
