from django.db import models

class District(models.Model):
    name = models.CharField(max_length=100, unique=True)
    code = models.CharField(max_length=10)

    def __str__(self):
        return self.name

class Hospital(models.Model):
    name = models.CharField(max_length=200)
    district = models.ForeignKey(District, on_delete=models.CASCADE, related_name='hospitals')
    type = models.CharField(max_length=100, choices=[('Government', 'Government'), ('Private', 'Private')])
    location = models.CharField(max_length=200)
    contact = models.CharField(max_length=100, blank=True, null=True)

    def __str__(self):
        return self.name
