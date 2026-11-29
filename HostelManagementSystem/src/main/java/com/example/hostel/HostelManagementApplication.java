
package com.example.hostel;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;

@SpringBootApplication
public class HostelManagementApplication {

    public static void main(String[] args) {
        SpringApplication.run(
            HostelManagementApplication.class, args);
    }

    @EventListener(ApplicationReadyEvent.class)
    public void openFrontend() {
        try {
            String frontendUrl = "http://localhost:8080/";

            System.out.println("Opening Hostel Management System: "
                    + frontendUrl);

            new ProcessBuilder(
                "cmd", "/c", "start", "", frontendUrl
            ).start();

        } catch (Exception e) {
            System.out.println("Unable to open frontend automatically.");
            e.printStackTrace();
        }
    }
}
