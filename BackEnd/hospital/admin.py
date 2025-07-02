from django.contrib import admin
from .models import District, Hospital, Doctor, Nurse

admin.site.register(District)
admin.site.register(Hospital)
admin.site.register(Doctor)
admin.site.register(Nurse)