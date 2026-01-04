package com.company.learning_hub;

import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;

public class TestImageUpload {
    // Временно для тестирования - создайте тестовое изображение вручную
    public static void main(String[] args) {
        System.out.println("Для тестирования:");
        System.out.println("1. Поместите изображение в папку: " + System.getProperty("user.dir") + "/uploads/");
        System.out.println("2. Переименуйте его в 'test-image.jpg'");
        System.out.println("3. Перезапустите приложение");
    }
}