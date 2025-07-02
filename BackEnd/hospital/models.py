from django.db import models

class District(models.Model):
    name = models.CharField(max_length=100)
    code = models.CharField(max_length=10, default="NA")  # Add if using code
    availability = models.CharField(max_length=50, default="Present")

    def __str__(self):
        return self.name

class Hospital(models.Model):
    name = models.CharField(max_length=200)
    code = models.CharField(max_length=20, default="HOSP000")
    location = models.CharField(max_length=200, default="Unknown")
    district = models.ForeignKey(District, related_name='hospitals', on_delete=models.CASCADE)

    def __str__(self):
        return self.name

class Doctor(models.Model):
    name = models.CharField(max_length=100)
    specialization = models.CharField(max_length=100, default="General")
    shift = models.CharField(max_length=100, default="9 AM – 5 PM")
    availability = models.CharField(max_length=50, default="Present")
    experience = models.CharField(max_length=100, default="0 Years")
    contact = models.CharField(max_length=100, default="N/A")
    hospital = models.ForeignKey(Hospital, related_name='doctors', on_delete=models.CASCADE)

    def __str__(self):
        return self.name

class Nurse(models.Model):
    name = models.CharField(max_length=100)
    ward = models.CharField(max_length=100, default="General Ward")
    shift = models.CharField(max_length=100, default="9 AM – 5 PM")
    availability = models.CharField(max_length=50, default="Present")
    experience = models.CharField(max_length=100, default="0 Years")
    contact = models.CharField(max_length=100, default="N/A")
    hospital = models.ForeignKey(Hospital, related_name='nurses', on_delete=models.CASCADE)

    def __str__(self):
        return self.name
