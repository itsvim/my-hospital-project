from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth import authenticate
import json

@csrf_exempt
def login_view(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
            username = data.get("username")
            password = data.get("password")

            user = authenticate(username=username, password=password)

            if user is not None:
                return JsonResponse({"message": "Login successful"}, status=200)
            else:
                return JsonResponse({"detail": "Invalid credentials"}, status=401)

        except Exception as e:
            return JsonResponse({"detail": str(e)}, status=400)

    return JsonResponse({"detail": "Method Not Allowed"}, status=405)
