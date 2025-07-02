from rest_framework.response import Response
from rest_framework.decorators import api_view
from .models import District
from .serializers import DistrictSerializer

@api_view(['GET'])
def get_district_data(request, district_name):
    try:
        district = District.objects.get(name=district_name)
        serializer = DistrictSerializer(district)
        return Response(serializer.data)
    except District.DoesNotExist:
        return Response({"error": "District not found"}, status=404)