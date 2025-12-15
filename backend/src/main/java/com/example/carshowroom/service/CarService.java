package com.example.carshowroom.service;

import com.example.carshowroom.model.Car;
import com.example.carshowroom.repository.CarRepository;
import com.lowagie.text.Document;
import com.lowagie.text.DocumentException;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.util.List;

@Service
public class CarService {

    @Autowired
    private CarRepository carRepository;

    public List<Car> getAllCars() {
        return carRepository.findAll();
    }

    public List<Car> getCarsByUserId(Long userId) {
        return carRepository.findByUserId(userId);
    }

    public Car saveCar(Car car) {
        return carRepository.save(car);
    }

    public void deleteCar(Long id) {
        carRepository.deleteById(id);
    }

    public ByteArrayInputStream generatePdf(List<Car> cars) {
        Document document = new Document();
        ByteArrayOutputStream out = new ByteArrayOutputStream();

        try {
            PdfWriter.getInstance(document, out);
            document.open();

            Font font = FontFactory.getFont(FontFactory.HELVETICA_BOLD);
            font.setSize(18);
            font.setColor(java.awt.Color.BLUE);

            Paragraph p = new Paragraph("Car Showroom Inventory", font);
            p.setAlignment(Paragraph.ALIGN_CENTER);
            document.add(p);

            PdfPTable table = new PdfPTable(5);
            table.setWidthPercentage(100f);
            table.setWidths(new int[] { 1, 3, 2, 3, 2 });
            table.setSpacingBefore(10);

            table.addCell("ID");
            table.addCell("Type");
            table.addCell("Seats");
            table.addCell("Color");
            table.addCell("Mileage");

            for (Car car : cars) {
                table.addCell(String.valueOf(car.getId()));
                table.addCell(car.getCarType());
                table.addCell(String.valueOf(car.getSeats()));
                table.addCell(car.getColor());
                table.addCell(String.valueOf(car.getMileage()));
            }

            document.add(table);
            document.close();

        } catch (DocumentException ex) {
            ex.printStackTrace();
        }

        return new ByteArrayInputStream(out.toByteArray());
    }
}
