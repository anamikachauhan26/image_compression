package com.example.backend;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import javax.imageio.IIOImage;
import javax.imageio.ImageIO;
import javax.imageio.ImageWriteParam;
import javax.imageio.ImageWriter;
import javax.imageio.stream.ImageOutputStream;
import java.awt.Graphics2D;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.Base64;
import java.util.HashMap;
import java.util.Iterator;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class CompressionController {

    @PostMapping("/compress")
    public ResponseEntity<Map<String, Object>> compressImage(
            @RequestParam("image") MultipartFile mf,
            @RequestParam("quality") int quality) {

        try {
            // File size validation (max 5MB)
            if (mf.getSize() > 5 * 1024 * 1024) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "File too large (max 5MB allowed)"));
            }

            // Read image
            BufferedImage originalImage = ImageIO.read(new ByteArrayInputStream(mf.getBytes()));
            if (originalImage == null) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "Invalid image file"));
            }

            // Get JPEG writer
            Iterator<ImageWriter> writers = ImageIO.getImageWritersByFormatName("jpg");
            if (!writers.hasNext()) {
                throw new IllegalStateException("No JPEG writers available");
            }
            ImageWriter writer = writers.next();

            ByteArrayOutputStream compressedOutputStream = new ByteArrayOutputStream();
            ImageOutputStream ios = ImageIO.createImageOutputStream(compressedOutputStream);
            writer.setOutput(ios);

            // Compression settings
            ImageWriteParam param = writer.getDefaultWriteParam();
            if (param.canWriteCompressed()) {
                param.setCompressionMode(ImageWriteParam.MODE_EXPLICIT);

                // Convert 0–100 → 0.0–1.0
                float qualityFactor = quality / 100.0f;
                qualityFactor = Math.max(0.0f, Math.min(1.0f, qualityFactor));

                param.setCompressionQuality(qualityFactor);
            }

            //  Convert to RGB (JPEG doesn't support alpha)
            BufferedImage rgbImage = new BufferedImage(
                    originalImage.getWidth(),
                    originalImage.getHeight(),
                    BufferedImage.TYPE_INT_RGB);

            Graphics2D g2d = rgbImage.createGraphics();
            try {
                g2d.drawImage(originalImage, 0, 0, null);
            } finally {
                g2d.dispose(); // Important fix (memory leak prevention)
            }

            // Write compressed image
            writer.write(null, new IIOImage(rgbImage, null, null), param);

            ios.close();
            writer.dispose();

            byte[] compressedBytes = compressedOutputStream.toByteArray();

            // Prepare response
            long originalSize = mf.getSize();
            long compressedSize = compressedBytes.length;

            String base64Image = "data:image/jpeg;base64," +
                    Base64.getEncoder().encodeToString(compressedBytes);

            Map<String, Object> response = new HashMap<>();
            response.put("originalSize", originalSize);
            response.put("compressedSize", compressedSize);
            response.put("imageStr", base64Image);

            return ResponseEntity.ok(response);

        } catch (IOException e) {
            return ResponseEntity.internalServerError()
                    .body(Map.of("error", "Error while compressing image"));
        }
    }
}