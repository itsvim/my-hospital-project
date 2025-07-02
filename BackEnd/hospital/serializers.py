from rest_framework import serializers
from .models import District, Hospital, Doctor, Nurse

class DoctorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Doctor
        fields = '__all__'

class NurseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Nurse
        fields = '__all__'

class HospitalSerializer(serializers.ModelSerializer):
    doctors = DoctorSerializer(many=True, read_only=True)
    nurses = NurseSerializer(many=True, read_only=True)

    class Meta:
        model = Hospital
        fields = ['name', 'code', 'location', 'doctors', 'nurses']

class DistrictSerializer(serializers.ModelSerializer):
    hospitals = HospitalSerializer(many=True, read_only=True)

    class Meta:
        model = District
        fields = ['name', 'code', 'hospitals']